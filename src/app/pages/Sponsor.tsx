import { motion } from "motion/react";
import {
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import Footer from "../components/Footer";
import { useState, useEffect } from "react";
import sponsorImg1 from "@/assets/4e2900d28fd2aad54a10ae7ebc3c636b1541933a.webp";
import sponsorImg2 from "@/assets/058ce268c11cfd4bcc6cf8235d3d9a95a43f3e03.webp";
import sponsorImg3 from "@/assets/07d5f73c72932623edaf345f0e55006d9b2e66ee.webp";

const Sponsor = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const sponsorImages = [
    {
      url: sponsorImg1,
      caption: "Our Team",
    },
    {
      url: sponsorImg2,
      caption: "Recognition",
    },
    {
      url: sponsorImg3,
      caption: "Innovation",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sponsorImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sponsorImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + sponsorImages.length) % sponsorImages.length,
    );
  };

  const sponsors = [
    { name: "Tech Corp", tier: "Platinum", logo: "🏢" },
    { name: "Marine Systems Inc", tier: "Gold", logo: "⚓" },
    { name: "Robotics Ltd", tier: "Gold", logo: "🤖" },
    { name: "Innovation Hub", tier: "Silver", logo: "💡" },
    { name: "Engineering Solutions", tier: "Silver", logo: "⚙️" },
    { name: "Ocean Tech", tier: "Bronze", logo: "🌊" },
  ];

  const sponsorMembers = [
    {
      name: "Dr. Ahmed Rahman",
      university: "Bangladesh University of Engineering and Technology",
      degree: "Ph.D. in Mechanical Engineering",
      currentWork: "Senior Robotics Engineer at Tesla",
      location: "San Francisco, USA",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njc5NDUyNzh8MA&ixlib=rb-4.1.0&q=80&w=400",
      linkedin: "https://linkedin.com",
      facebook: "https://facebook.com",
      email: "ahmed.rahman@example.com",
    },
    {
      name: "Eng. Fatima Khan",
      university: "Bangladesh University of Engineering and Technology",
      degree: "M.Sc. in Electrical Engineering",
      currentWork: "Lead AI Researcher at Google DeepMind",
      location: "London, UK",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Nzk0NTI3OHww&ixlib=rb-4.1.0&q=80&w=400",
      linkedin: "https://linkedin.com",
      facebook: "https://facebook.com",
      email: "fatima.khan@example.com",
    },
    {
      name: "Mohammad Hasan",
      university: "Bangladesh University of Engineering and Technology",
      degree: "B.Sc. in Computer Science",
      currentWork: "Founder & CEO at TechVentures BD",
      location: "Dhaka, Bangladesh",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njc5NDUyNzh8MA&ixlib=rb-4.1.0&q=80&w=400",
      linkedin: "https://linkedin.com",
      facebook: "https://facebook.com",
      email: "mohammad.hasan@example.com",
    },
  ];

  const benefits = [
    {
      tier: "Platinum",
      amount: "$10,000+",
      color: "from-gray-300 to-gray-100",
      benefits: [
        "Logo on submarine and team apparel",
        "Social media recognition",
        "Speaking opportunity at events",
        "Access to competition footage",
        "Annual report featuring your contribution",
      ],
    },
    {
      tier: "Gold",
      amount: "$5,000 - $9,999",
      color: "from-yellow-600 to-yellow-400",
      benefits: [
        "Logo on team website and materials",
        "Social media mentions",
        "Competition updates",
        "Annual team report",
      ],
    },
    {
      tier: "Silver",
      amount: "$2,500 - $4,999",
      color: "from-gray-400 to-gray-300",
      benefits: [
        "Logo on team website",
        "Social media recognition",
        "Newsletter subscription",
      ],
    },
    {
      tier: "Bronze",
      amount: "$1,000 - $2,499",
      color: "from-orange-700 to-orange-500",
      benefits: ["Logo on team website", "Social media mention"],
    },
  ];

  return (
    <div className="min-h-screen -mt-20">
      {/* Hero Section with Image Slider */}
      <section className="relative h-screen overflow-hidden">
        {/* Full Background Image Slider */}
        <div className="absolute inset-0">
          {sponsorImages.map((image, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{
                opacity: currentSlide === index ? 1 : 0,
                scale: currentSlide === index ? 1 : 1.1,
              }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.caption}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Content on Right Side */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto flex justify-end">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="max-w-2xl bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl"
              >
                <motion.h2
                  key={currentSlide}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-6xl text-white mb-6 font-bold"
                >
                  Our{" "}
                  <span className="text-red-500">
                    {sponsorImages[currentSlide].caption}
                  </span>
                </motion.h2>
                <motion.p
                  key={`desc-${currentSlide}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed"
                >
                  Together with our valued sponsors and partners, we are pushing
                  the boundaries of underwater robotics. Your support enables us
                  to compete at international competitions and develop
                  cutting-edge technology that shapes the future of marine
                  robotics.
                </motion.p>

                {/* Dots Indicator */}
                <div className="flex space-x-3">
                  {sponsorImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-3 rounded-full transition-all duration-300 ${
                        currentSlide === index
                          ? "bg-red-500 w-12"
                          : "bg-white/50 w-3"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-red-600 text-gray-800 hover:text-white p-3 md:p-4 rounded-full transition-all duration-300 shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-red-600 text-gray-800 hover:text-white p-3 md:p-4 rounded-full transition-all duration-300 shadow-lg"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Bottom Wave */}
        <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0] z-10">
          <svg
            className="relative block w-full h-[60px] md:h-[80px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              fill="rgb(239, 246, 255)"
            ></path>
          </svg>
        </div>
      </section>

      {/* BUET Alumni Association Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-blue-950">
              Special Thanks to{" "}
              <span className="text-red-600">BUET 90 Batch</span>
            </h2>
            <p className="text-lg md:text-xl text-blue-800 leading-relaxed mb-8">
              We are incredibly grateful to the{" "}
              <strong>BUET Alumni Association</strong> for their unwavering
              support and guidance throughout our journey. Their contributions
              have been instrumental in helping us acquire essential equipment,
              participate in international competitions, and develop innovative
              underwater robotics solutions. The Alumni Association's commitment
              to fostering the next generation of engineers has made a profound
              impact on our team's success and growth.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-3 bg-red-600 text-white px-8 py-4 rounded-full shadow-xl"
            >
              <Users className="w-6 h-6" />
              <span className="text-lg font-semibold">
                Proud Alumni Partners
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Current Sponsors */}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Sponsor;
