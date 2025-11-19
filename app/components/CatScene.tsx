"use client";

import { motion, type Transition } from "framer-motion";

const shimmerTransition: Transition = {
  duration: 2.4,
  repeat: Infinity,
  repeatType: "mirror"
};

export function CatScene() {
  return (
    <section className="scene" aria-label="Animasi induk kucing memeluk anaknya di tengah hujan">
      <div className="scene__rain scene__rain--distant" />
      <div className="scene__rain scene__rain--near" />
      <div className="scene__mist" />

      <motion.div
        className="scene__glow"
        initial={{ opacity: 0.4, scale: 0.95 }}
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.95, 1, 0.97] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.div
        className="cats"
        initial={{ scale: 0.95, y: 10 }}
        animate={{ scale: [0.95, 1, 0.97], y: [10, 8, 12] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <motion.div
          className="cat cat--mother"
          initial={{ rotate: -2 }}
          animate={{ rotate: [-2, -1, -3, -2], x: [0, -3, 1, 0] }}
          transition={{ duration: 7.5, repeat: Infinity }}
        >
          <div className="cat__shadow" />
          <div className="cat__body">
            <div className="cat__back" />
            <motion.div
              className="cat__tail"
              initial={{ rotate: 12 }}
              animate={{ rotate: [12, 18, 10, 14] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </div>
          <div className="cat__head">
            <div className="cat__ear cat__ear--left" />
            <div className="cat__ear cat__ear--right" />
            <motion.div
              className="cat__face"
              animate={{
                scaleY: [1, 0.98, 1],
                y: [0, 1.5, 0],
                rotate: [0, -1, 0]
              }}
              transition={{ duration: 3.2, repeat: Infinity, delay: 1.2 }}
            >
              <div className="cat__eye cat__eye--left" />
              <div className="cat__eye cat__eye--right" />
              <motion.div
                className="cat__nose"
                animate={{ y: [0, 0.5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="cat cat--kitten"
          initial={{ y: 4 }}
          animate={{
            y: [4, 8, 3, 6, 4],
            scale: [0.94, 0.91, 0.95, 0.92, 0.94]
          }}
          transition={{ duration: 4.8, repeat: Infinity }}
        >
          <div className="cat__shadow" />
          <div className="cat__body">
            <div className="cat__back" />
            <motion.div
              className="cat__tail"
              animate={{ rotate: [20, 10, 24, 18] }}
              transition={shimmerTransition}
            />
          </div>
          <div className="cat__head">
            <div className="cat__ear cat__ear--left" />
            <div className="cat__ear cat__ear--right" />
            <motion.div
              className="cat__face"
              animate={{
                scaleY: [0.9, 0.85, 0.92, 0.88, 0.9],
                y: [2, 3, 2.5, 3.2, 2]
              }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <div className="cat__eye cat__eye--left" />
              <div className="cat__eye cat__eye--right" />
              <motion.div
                className="cat__nose"
                animate={{ y: [0, 1, 0.5, 1, 0] }}
                transition={shimmerTransition}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="scene__raindrop"
        animate={{ y: [0, 100], opacity: [0, 0.8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />

      <div className="caption">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          Pelukan Hangat
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.4 }}
        >
          Anak kucing kecil menggigil di bawah hujan deras, hingga sang induk datang
          menyelimuti hangat dengan tubuhnya.
        </motion.p>
      </div>
    </section>
  );
}
