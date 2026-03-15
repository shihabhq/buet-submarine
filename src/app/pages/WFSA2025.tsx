import { motion } from "motion/react";
import { Award, Leaf, Cpu } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import Footer from "../components/Footer";

// Import ferry image
import ferryHeroImage from "@/assets/ef081b22dde9e51fd21dfc0737ff828e560a63ef.webp";
import teamPhotoWithFlag from "@/assets/fff8a819f598251b9a912707ba9df8795776f52d.webp";

const WFSA2025 = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 -mt-20">
      {/* Ferry Hero Image Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Static Hero Image */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={ferryHeroImage}
            alt="WFSA 2025 Ferry Design - Walia Spirit"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-950/70 to-blue-900/90" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4 max-w-5xl">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl text-white mb-6 font-bold"
            >
              WFSA <span className="text-red-500">2025</span>
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-3xl text-blue-200 mb-4"
            >
              World Ferry Safety Association
            </motion.p>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white font-semibold"
            >
              Ferry Design Competition 2025
            </motion.p>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="relative block w-full h-[60px] md:h-[80px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              fill="#f9fafb"
            ></path>
          </svg>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl text-gray-900 mb-6 text-center font-bold"
            >
              Project <span className="text-red-500">Overview</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gray-700 text-lg leading-relaxed text-center mb-8"
            >
              Our 2025 WFSA entry represents the pinnacle of sustainable
              maritime engineering, featuring hydrogen fuel cell technology,
              advanced automation, and AI-powered energy management systems.
              This design showcases our commitment to the future of green
              maritime transportation.
            </motion.p>
          </div>
        </div>

        {/* Bottom Wave */}
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-center mb-12 text-gray-900 font-bold"
          >
            2025 <span className="text-red-500">Achievements</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Award className="w-12 h-12 text-red-500" />,
                title: "3rd Position",
                description:
                  "Secured 3rd place in the prestigious WFSA 2025 competition",
              },
              {
                icon: <Leaf className="w-12 h-12 text-red-500" />,
                title: "Green Technology",
                description:
                  "Hydrogen fuel cell system with zero harmful emissions",
              },
              {
                icon: <Cpu className="w-12 h-12 text-red-500" />,
                title: "Smart Ferry",
                description:
                  "Fully autonomous operation with AI decision-making",
              },
            ].map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white p-8 rounded-xl border border-red-500/30 shadow-xl text-center"
              >
                <div className="flex justify-center mb-4">
                  {achievement.icon}
                </div>
                <h3 className="text-2xl text-gray-900 mb-3 font-bold">
                  {achievement.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Highlights */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-center mb-12 text-gray-900 font-bold"
          >
            Design <span className="text-red-500">Highlights</span>
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                title: "Passenger Capacity: 300",
                description: "Luxury seating with panoramic windows",
              },
              {
                title: "Hydrogen Fuel Cells",
                description: "Clean energy with 200km operational range",
              },
              {
                title: "Speed: 30 knots",
                description: "Advanced hull design for maximum efficiency",
              },
              {
                title: "Autonomous Navigation",
                description:
                  "AI-powered route optimization and obstacle avoidance",
              },
              {
                title: "Smart Energy Management",
                description: "Machine learning for optimal power distribution",
              },
              {
                title: "Zero Emissions",
                description: "Only water vapor as byproduct - completely clean",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 bg-white p-6 rounded-xl border border-red-500/30 shadow-lg"
              >
                <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0 font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl text-gray-900 mb-1 font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Photo with Bangladesh Flag Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            {/* First Team Image - With Bangladesh Flag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-red-500/30 mb-8"
            >
              <ImageWithFallback
                src={teamPhotoWithFlag}
                alt="Team Black Pearl representing Bangladesh at WFSA 2025"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent pointer-events-none" />

              {/* Caption Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-blue-950/90 to-transparent"
              >
                <p className="text-white text-lg md:text-xl text-center font-semibold">
                  Team Black Pearl - WFSA 2025 Competition
                </p>
                <p className="text-blue-200 text-center mt-2">
                  Bangladesh University of Engineering and Technology
                </p>
              </motion.div>
            </motion.div>

            {/* Pride Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 text-center"
            ></motion.div>

            {/* Meet Our Team Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-12 text-center"
            >
              <motion.a
                href="/wfsa-2025-team"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(239, 68, 68, 0.8)",
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-5 rounded-full text-xl font-semibold shadow-lg transition-all duration-300"
              >
                Meet Our Team
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default WFSA2025;
