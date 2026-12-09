import sys,json,math,base64,io,os
import numpy as np, bpy
from PIL import Image,ImageDraw
n=sys.argv[1]; out=sys.argv[2]; W,H=1230,510; SAMP=int(sys.argv[3]) if len(sys.argv)>3 else 48
SD=sys.argv[4] if len(sys.argv)>4 else '/tmp'
D=json.load(open(f'{SD}/scene_{n}.json'))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=SAMP; sc.cycles.use_denoising=True
sc.render.resolution_x=W; sc.render.resolution_y=H; sc.render.image_settings.file_format='PNG'
sc.view_settings.view_transform='Filmic' if 'Filmic' in [x.identifier for x in bpy.types.ColorManagedViewSettings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
def lin(c): c/=255; return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def col(h): return (lin((h>>16)&255),lin((h>>8)&255),lin(h&255),1)
tmp=SD+'/tex_'+n; os.makedirs(tmp,exist_ok=True); cache={}
def mkmat(m,i):
    mt=bpy.data.materials.new('m%d'%i); mt.use_nodes=True; nt=mt.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=col(m['c']); b.inputs['Roughness'].default_value=max(.05,m['r']); b.inputs['Metallic'].default_value=min(1,m['m'])
    if m['e'] and m['ei']>0:
        b.inputs['Emission Color'].default_value=col(m['e']); b.inputs['Emission Strength'].default_value=m['ei']*1.2
    if m['img']:
        raw=base64.b64decode(m['img'].split(',')[1]); p=f'{tmp}/t{i}.png'; open(p,'wb').write(raw)
        im=bpy.data.images.load(p); tx=nt.nodes.new('ShaderNodeTexImage'); tx.image=im
        nt.links.new(tx.outputs['Color'],b.inputs['Base Color'])
        if m['e'] and m['ei']>0: nt.links.new(tx.outputs['Color'],b.inputs['Emission Color'])
    if m['t'] and m['o']<1: b.inputs['Alpha'].default_value=m['o']; mt.blend_method='BLEND' if hasattr(mt,'blend_method') else None
    return mt
def conv(v): return np.stack([v[:,0],-v[:,2],v[:,1]],1)
for k,me in enumerate(D['meshes']):
    pos=np.array(me['pos'],dtype=float).reshape(-1,3); M=np.array(me['mw']).reshape(4,4).T
    w=(np.c_[pos,np.ones(len(pos))]@M.T)[:,:3]; w=conv(w)
    idx=np.array(me['idx']).reshape(-1,3) if me['idx'] else np.arange(len(pos)).reshape(-1,3)
    mesh=bpy.data.meshes.new('o%d'%k); mesh.from_pydata(w.tolist(),[],idx.tolist()); mesh.update()
    for p_ in mesh.polygons: p_.use_smooth=True
    if me['uv']:
        uv=np.array(me['uv']).reshape(-1,2); l=mesh.uv_layers.new()
        for poly in mesh.polygons:
            for li in poly.loop_indices: l.data[li].uv=uv[mesh.loops[li].vertex_index]
    ms=me['m']
    for j,m in enumerate(ms): mesh.materials.append(mkmat(m,k*10+j))
    if len(ms)>1 and me['groups']:
        for s,c,mi in me['groups']:
            for t in range(s//3,(s+c)//3):
                if t<len(mesh.polygons): mesh.polygons[t].material_index=mi
    ob=bpy.data.objects.new('o%d'%k,mesh); sc.collection.objects.link(ob)
# estudio branco
bpy.ops.mesh.primitive_plane_add(size=2000,location=(0,0,-0.05)); pl=bpy.context.object
mt=bpy.data.materials.new('mat'); mt.use_nodes=True; bb_=mt.node_tree.nodes['Principled BSDF']; bb_.inputs['Base Color'].default_value=(.93,.93,.92,1); bb_.inputs['Roughness'].default_value=.6; pl.data.materials.append(mt)
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; bg=wd.node_tree.nodes['Background']; bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=1.6
ld=bpy.data.lights.new('a','AREA'); ld.energy=90000; ld.size=300; lo=bpy.data.objects.new('a',ld); lo.location=(40,-60,300); lo.rotation_euler=(math.radians(10),math.radians(8),0); sc.collection.objects.link(lo)
ld2=bpy.data.lights.new('b','AREA'); ld2.energy=25000; ld2.size=250; l2=bpy.data.objects.new('b',ld2); l2.location=(-220,80,160); l2.rotation_euler=(math.radians(60),math.radians(-40),0); sc.collection.objects.link(l2)
# camera
c=D['cam']; cd=bpy.data.cameras.new('c'); cd.sensor_fit='VERTICAL'; cd.sensor_height=24; cd.lens=12/math.tan(math.radians(c['fov'])/2)
co=bpy.data.objects.new('c',cd); sc.collection.objects.link(co); sc.camera=co
P=np.array(c['p']);Tt=np.array(c['t']); co.location=conv(P[None,:])[0].tolist()
tgt=conv(Tt[None,:])[0]; dirv=tgt-np.array(co.location)
from mathutils import Vector
co.rotation_euler=Vector(dirv.tolist()).to_track_quat('-Z','Y').to_euler()
sc.render.filepath=out; bpy.ops.render.render(write_still=True); print('done')
