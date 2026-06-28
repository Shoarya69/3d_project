import { motion, AnimatePresence } from "framer-motion";
export default function Bg_effect({bgImage,blendColor}){
    return(
       <>
            <motion.div
                key={bgImage}
                className="fixed inset-0 bg-cover bg-center"
                style={{
                backgroundImage: `url(${bgImage})`,
                filter: "brightness(1.2) contrast(1.1) saturate(1.3)",
                zIndex: -5,
                }}
            />

            <motion.div
                    className="fixed inset-0 pointer-events-none"
                    animate={{
                        backgroundColor: blendColor,
                    }}
                    transition={{
                        duration: 0.4,
                    }}
                    style={{
                        zIndex: -4,
                        opacity: 0.7,
                    }}
                    />
            </>
    );
}