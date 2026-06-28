import React, {useEffect,useRef} from 'react'
import * as THREE from "three";
import { Canvas, useThree } from '@react-three/fiber'
import { Edges, OrbitControls, useGLTF,useTexture, useAnimations } from '@react-three/drei'
import { Environment } from "@react-three/drei";
// import { Camera } from 'three';
// import { normalMap } from 'three/src/nodes/display/NormalMapNode.js';
// import { sample } from 'three/src/nodes/utils/SampleNode.js';
// import { texture } from 'three/src/nodes/accessors/TextureNode.js';
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';

const Dog = ({mat}) => {

  gsap.registerPlugin(useGSAP);
  gsap.registerPlugin(ScrollTrigger);
  
  const model = useGLTF("/models/dog.drc.glb");
  useThree(({camera,scene,gl})=>{
    // console.log(camera.position);
    camera.position.z=0.6;
    gl.toneMapping = THREE.ReinhardToneMapping,
    gl.outputColorSpace = THREE.SRGBColorSpace
    // camera.position.y=0.7;

  })
 
  const {actions} = useAnimations(model.animations,model.scene);

  useEffect(()=>{
    actions["Take 001"].play()
  },[actions])

  const [ 
    normalMap,
     ]= (useTexture(['/dog_normals.jpg'])).map(texture=>{
                                                                  texture.flipY=false,
                                                                  texture.colorSpace= THREE.SRGBColorSpace
                                                                  return texture                                              
                                                                }
                                                    )
  
   const [ branchMap, branchNormalMap ] = useTexture([ "/branches_diffuse.jpeg", "/branches_normals.jpeg" ])
   branchMap.flipY = false
   branchMap.colorSpace = THREE.SRGBColorSpace
   branchNormalMap.flipY = false
   branchNormalMap.colorSpace = THREE.LinearSRGBColorSpace
  const [eyeNormalMap, newmatcap ] = (useTexture(["/dog_diffuse.png","/matcap/eye4.jpg"])).map(texture=>{
                                                                  texture.flipY=false,
                                                                  texture.colorSpace= THREE.SRGBColorSpace
                                                                  return texture                                              
                                                                }
                                                    );
  const [
        mat1,
        mat2,
        mat3,
        mat4,
        mat5,
        mat6,
        mat7,
        mat8,
        mat9,
        mat10,
        mat11,
        mat12,
        mat13,
        mat14,
        mat15,
        mat16,
        mat17,
        mat18,
        mat19,
        mat20
    ] = (useTexture([
        "/matcap/mat-1.png",
        "/matcap/mat-2.png",
        "/matcap/mat-3.png",
        "/matcap/mat-4.png",
        "/matcap/mat-5.png",
        "/matcap/mat-6.png",
        "/matcap/mat-7.png",
        "/matcap/mat-8.png",
        "/matcap/mat-9.png",
        "/matcap/mat-10.png",
        "/matcap/mat-11.png",
        "/matcap/mat-12.png",
        "/matcap/mat-13.png",
        "/matcap/mat-14.png",
        "/matcap/mat-15.png",
        "/matcap/mat-16.png",
        "/matcap/mat-17.png",
        "/matcap/mat-18.png",
        "/matcap/mat-19.png",
        "/matcap/mat-20.png",
    ])).map(texture => {
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchNormalMap,
    map: branchMap,
  })
//   const eyeMaterial = new THREE.MeshMatcapMaterial({
//     map: eyeNormalMap,
//     matcap: newmatcap,    
       
// })
    const eyeMaterial = new THREE.MeshPhysicalMaterial({
      map: eyeNormalMap,
      roughness: 0,
      metalness: 0,
      transmission: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0,
      envMapIntensity: 5,
    })
  const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap:normalMap,
        matcap:mat2
      })  
      const material = useRef({
        uMatcap1: { value: mat19 },
        uMatcap2: { value: mat2 },
        uProgress: { value: 1.0 }
    })
  


        function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        // Store reference to shader uniforms for GSAP animation

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }
    dogMaterial.onBeforeCompile = onBeforeCompile;
 model.scene.traverse((child) => {
  if (!child.isMesh) return;
  
  const name = child.name;
  
  if (name.includes("Reye") || name.includes("Leye")) {
    // ✅ exact eye mesh names
    child.material = eyeMaterial;
    // <mesh material={eyeMaterial} />
  } else if (name.includes("DOG_BODY")) {
    // ✅ exact dog body mesh
    child.material = dogMaterial;
  } else if (name.includes("BRANCHS") || name.includes("branch") || name.includes("leaf")) {
    // ✅ branch + leaf meshes
    child.material = branchMaterial;
  }
});



  const dogModel = useRef(model)

  useGSAP(()=>{
      const tl = gsap.timeline({
        scrollTrigger:{
          trigger:"#section_1",
          endTrigger:"#section_3",
          start: "top top",
          end:"bottom bottom",
          markers:true,
          scrub:true
        }
      })
      tl.to(dogModel.current.scene.position,{
        z:"-=0.75",
        y:"+=0.1",
        duration: 3
      }).to(dogModel.current.scene.rotation,{
        x:`+=${Math.PI/10}`
      })
      .to(dogModel.current.scene.rotation,{
        y:`-=${Math.PI}`
      },"third")
      .to(dogModel.current.scene.position,{
        x:`-=0.5`,
        z:'+=0.6',
        y:"-=0.1"
      },"third")
  },[])
  useEffect(() => {

          const baseRotationY = Math.PI / 3.7;
          const baseRotationX = 0;

          const handleMouseMove = (e) => {

            const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            const mouseY = (e.clientY / window.innerHeight) * 2 - 1;

                    gsap.to(dogModel.current.scene.rotation, {
                      y: baseRotationY + mouseX * (Math.PI / 40), // ±5°
                      x: baseRotationX + mouseY * (Math.PI / 40), // ±5°
                      duration: 0.4,
                      ease: "power2.out"
                    });

                  };

                  window.addEventListener("mousemove", handleMouseMove);

                  return () => {
                    window.removeEventListener("mousemove", handleMouseMove);
                  };

                }, []);
      const matcaps = {
              mat1,
              mat2,
              mat3,
              mat4,
              mat5,
              mat6,
              mat7,
              mat8,
              mat9,
              mat10,
              mat11,
              mat12,
              mat13,
              mat14,
              mat15,
              mat16,
              mat17,
              mat18,
              mat19,
              mat20,
            };
      useEffect(() => {
              if (!mat) return;

              const selectedMat = matcaps[mat];
              if (!selectedMat) return;

              material.current.uMatcap1.value = selectedMat;

              gsap.to(material.current.uProgress, {
                value: 0,
                duration: 0.3,
                onComplete: () => {
                  material.current.uMatcap2.value = selectedMat;
                  material.current.uProgress.value = 1;
                }
              });

            }, [mat]);
  return (
    <>
    <pointLight
      position={[0, 0.5, 1]}
      intensity={30}
    />
      <Environment preset="studio" />
      <primitive object={model.scene} position={[0.25,-0.54,0]} rotation={[0,Math.PI/3.7,0]} />
       <directionalLight position={[0,5,5]} color={0xFFFFFF} intensity={10} />
      {/* Controls */}
      {/* <OrbitControls /> */}
      
    </>
  )
}

export default Dog