import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Star, Map, Filter, BookOpen, 
  Users, Award, Shield, Clock, Zap, ChevronRight,
  BarChart2, MessageCircle, Settings, Globe, 
  School, PenTool, Bookmark, FileText, Lightbulb,
  Compass, Briefcase, Backpack, Ruler, Calculator,
  Palette, Music, Microscope, Cpu, Coffee, 
  BookMarked, Pencil, Presentation, Glasses, 
  Atom, Trophy, Beaker, Puzzle, Apple, Bus, 
  Dumbbell, Stethoscope, Rocket, Brain, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function LandingPage() {
  return (
    <div className="bg-[#121212] text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF5A36] via-[#121212] to-[#121212] opacity-10" />
        
        {/* Floating Education Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute top-[10%] left-[10%]"
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <School className="w-12 h-12 text-[#FF5A36] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute top-[20%] right-[15%]"
            animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
          >
            <PenTool className="w-10 h-10 text-[#FFE145] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[30%] left-[20%]"
            animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <Bookmark className="w-8 h-8 text-[#00A86B] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[20%] right-[25%]"
            animate={{ y: [0, -12, 0], rotate: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
          >
            <FileText className="w-9 h-9 text-[#FF5A36] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute top-[40%] left-[30%]"
            animate={{ y: [0, -15, 0], rotate: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 6.5, ease: "easeInOut" }}
          >
            <Lightbulb className="w-11 h-11 text-[#FFE145] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute top-[15%] left-[40%]"
            animate={{ y: [0, -10, 0], rotate: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          >
            <Pencil className="w-8 h-8 text-[#FF5A36] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute top-[35%] right-[30%]"
            animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 5.8, ease: "easeInOut" }}
          >
            <Glasses className="w-10 h-10 text-[#00A86B] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[40%] right-[10%]"
            animate={{ y: [0, -15, 0], rotate: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 6.2, ease: "easeInOut" }}
          >
            <Apple className="w-9 h-9 text-[#FFE145] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[15%] left-[40%]"
            animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
          >
            <BookMarked className="w-10 h-10 text-[#FF5A36] opacity-30" />
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center relative z-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex justify-center mb-8"
            >
              <img src="/logo.svg" alt="NearBy School Logo" className="h-24 w-24 animate-float" />
            </motion.div>
            <h1 className="text-7xl font-bold mb-6">
              <span className="gradient-text">NearBy School</span>
            </h1>
            <p className="text-2xl text-gray-400 max-w-3xl mx-auto">
              Your comprehensive platform for discovering, comparing, and choosing the perfect educational institution
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/search"
                className="inline-flex items-center px-8 py-4 bg-[#FF5A36] text-white rounded-full font-semibold hover:bg-[#ff4a23] transition-colors"
              >
                <Search className="mr-2 h-5 w-5" />
                Start Exploring
              </Link>
              <Link
                to="/compare"
                className="inline-flex items-center px-8 py-4 bg-[#1a1a1a] text-white rounded-full font-semibold hover:bg-[#222222] transition-colors border border-[#333333]"
              >
                <Award className="mr-2 h-5 w-5" />
                Compare Schools
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Key Features Section */}
      <div className="bg-[#1a1a1a] py-20 relative overflow-hidden">
        {/* Background Education Icons */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <Ruler className="absolute top-[10%] left-[5%] w-16 h-16 text-white" />
          <Calculator className="absolute top-[20%] right-[10%] w-14 h-14 text-white" />
          <Backpack className="absolute bottom-[15%] left-[15%] w-20 h-20 text-white" />
          <Compass className="absolute bottom-[25%] right-[5%] w-16 h-16 text-white" />
          <Presentation className="absolute top-[40%] left-[20%] w-18 h-18 text-white" />
          <Trophy className="absolute top-[30%] right-[25%] w-16 h-16 text-white" />
          <Bus className="absolute bottom-[40%] left-[30%] w-18 h-18 text-white" />
          <Sparkles className="absolute bottom-[10%] right-[20%] w-14 h-14 text-white" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold gradient-text mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-400">Everything you need to make an informed decision</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Search className="h-8 w-8 text-[#FFE145]" />}
              title="Smart Search"
              description="Advanced filtering system with real-time results and location-based recommendations"
            />
            <FeatureCard
              icon={<Map className="h-8 w-8 text-[#00A86B]" />}
              title="Interactive Maps"
              description="Visual exploration with detailed insights about schools in your preferred areas"
            />
            <FeatureCard
              icon={<Star className="h-8 w-8 text-[#FF5A36]" />}
              title="Reviews & Ratings"
              description="Comprehensive rating system with verified parent reviews and detailed feedback"
            />
          </div>
        </div>
      </div>

      {/* Advanced Features Section */}
      <div className="py-20 relative overflow-hidden">
        {/* Background Education Icons */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <Palette className="absolute top-[15%] left-[8%] w-16 h-16 text-white" />
          <Music className="absolute top-[25%] right-[12%] w-14 h-14 text-white" />
          <Microscope className="absolute bottom-[10%] left-[20%] w-18 h-18 text-white" />
          <Cpu className="absolute bottom-[20%] right-[8%] w-16 h-16 text-white" />
          <Coffee className="absolute top-[50%] left-[50%] w-12 h-12 text-white" />
          <Atom className="absolute top-[35%] right-[30%] w-16 h-16 text-white" />
          <Beaker className="absolute bottom-[30%] left-[35%] w-14 h-14 text-white" />
          <Puzzle className="absolute top-[10%] left-[30%] w-16 h-16 text-white" />
          <Dumbbell className="absolute bottom-[40%] right-[25%] w-14 h-14 text-white" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold gradient-text mb-4">Advanced Tools</h2>
            <p className="text-xl text-gray-400">Powerful features to help you make the best choice</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ToolCard
              icon={<BarChart2 className="h-6 w-6 text-[#FF5A36]" />}
              title="Performance Analytics"
              description="Compare academic performance, rankings, and success rates"
            />
            <ToolCard
              icon={<Shield className="h-6 w-6 text-[#00A86B]" />}
              title="Safety Metrics"
              description="Detailed safety records and security measures"
            />
            <ToolCard
              icon={<MessageCircle className="h-6 w-6 text-[#FFE145]" />}
              title="Community Forum"
              description="Connect with parents and get firsthand insights"
            />
            <ToolCard
              icon={<Settings className="h-6 w-6 text-[#FF5A36]" />}
              title="Customization"
              description="Personalize your search with custom filters"
            />
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-[#1a1a1a] py-20 relative overflow-hidden">
        {/* Background Education Icons */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <School className="absolute top-[10%] left-[10%] w-20 h-20 text-white" />
          <BookOpen className="absolute top-[15%] right-[15%] w-16 h-16 text-white" />
          <PenTool className="absolute bottom-[20%] left-[8%] w-14 h-14 text-white" />
          <Briefcase className="absolute bottom-[15%] right-[10%] w-18 h-18 text-white" />
          <Stethoscope className="absolute top-[40%] left-[25%] w-16 h-16 text-white" />
          <Rocket className="absolute top-[25%] right-[30%] w-18 h-18 text-white" />
          <Brain className="absolute bottom-[35%] left-[40%] w-16 h-16 text-white" />
          <Trophy className="absolute bottom-[25%] right-[35%] w-14 h-14 text-white" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold gradient-text mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-400">Benefits that set us apart</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BenefitCard
              icon={<Clock className="h-12 w-12 text-[#FFE145]" />}
              title="Save Time"
              description="Quick and efficient school search process"
              features={['Instant Results', 'Smart Filters', 'Quick Comparison']}
            />
            <BenefitCard
              icon={<Zap className="h-12 w-12 text-[#FF5A36]" />}
              title="Make Better Decisions"
              description="Comprehensive data for informed choices"
              features={['Detailed Analytics', 'Parent Reviews', 'Performance Metrics']}
            />
            <BenefitCard
              icon={<Globe className="h-12 w-12 text-[#00A86B]" />}
              title="Stay Connected"
              description="Engage with the school community"
              features={['Discussion Forums', 'Event Updates', 'Direct Messages']}
            />
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 relative overflow-hidden">
        {/* Background Education Icons */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <Compass className="absolute top-[5%] left-[15%] w-16 h-16 text-white" />
          <Lightbulb className="absolute top-[10%] right-[10%] w-14 h-14 text-white" />
          <FileText className="absolute bottom-[15%] left-[12%] w-16 h-16 text-white" />
          <Bookmark className="absolute bottom-[10%] right-[15%] w-14 h-14 text-white" />
          <Presentation className="absolute top-[30%] left-[25%] w-18 h-18 text-white" />
          <Calculator className="absolute top-[20%] right-[25%] w-14 h-14 text-white" />
          <Bus className="absolute bottom-[30%] left-[30%] w-16 h-16 text-white" />
          <Sparkles className="absolute bottom-[25%] right-[30%] w-14 h-14 text-white" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold gradient-text mb-4">How It Works</h2>
            <p className="text-xl text-gray-400">Find your ideal school in three simple steps</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <StepCard
              number="1"
              icon={<Map className="h-12 w-12 text-[#FF5A36]" />}
              title="Enter Location"
              description="Share your location or enter an address to find schools nearby"
            />
            <StepCard
              number="2"
              icon={<Filter className="h-12 w-12 text-[#FFE145]" />}
              title="Apply Filters"
              description="Filter schools by board, fees, facilities, and more"
            />
            <StepCard
              number="3"
              icon={<BookOpen className="h-12 w-12 text-[#00A86B]" />}
              title="Compare & Choose"
              description="Compare schools side by side and make the best choice"
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF5A36] via-[#121212] to-[#121212] opacity-10" />
        
        {/* Floating Education Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute top-[20%] left-[15%]"
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <School className="w-12 h-12 text-[#FF5A36] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute top-[30%] right-[20%]"
            animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
          >
            <BookOpen className="w-10 h-10 text-[#FFE145] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[20%] left-[25%]"
            animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <img src="/logo.svg" alt="NearBy School Logo" className="w-8 h-8 opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[30%] right-[15%]"
            animate={{ y: [0, -12, 0], rotate: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
          >
            <PenTool className="w-9 h-9 text-[#FF5A36] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute top-[15%] left-[35%]"
            animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          >
            <Atom className="w-10 h-10 text-[#00A86B] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute top-[40%] right-[30%]"
            animate={{ y: [0, -15, 0], rotate: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 6.2, ease: "easeInOut" }}
          >
            <Rocket className="w-12 h-12 text-[#FFE145] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[40%] left-[10%]"
            animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 5.8, ease: "easeInOut" }}
          >
            <Puzzle className="w-8 h-8 text-[#FF5A36] opacity-30" />
          </motion.div>
          <motion.div 
            className="absolute bottom-[15%] right-[35%]"
            animate={{ y: [0, -12, 0], rotate: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
          >
            <Brain className="w-10 h-10 text-[#00A86B] opacity-30" />
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold gradient-text mb-6">
              Ready to Find Your Ideal School?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of parents who have found the perfect school for their children
            </p>
            <Link
              to="/search"
              className="inline-flex items-center px-8 py-4 bg-[#00A86B] text-white rounded-full font-semibold hover:bg-[#008f5a] transition-colors"
            >
              <Users className="mr-2 h-5 w-5" />
              Get Started Now
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-6 bg-[#222222] rounded-xl hover:bg-[#2a2a2a] transition-colors"
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}

function ToolCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-6 bg-[#222222] rounded-xl hover:bg-[#2a2a2a] transition-colors"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-[#333333] rounded-lg">{icon}</div>
        <ChevronRight className="w-5 h-5 text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </motion.div>
  );
}

function BenefitCard({ icon, title, description, features }: { icon: React.ReactNode; title: string; description: string; features: string[] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-6 bg-[#222222] rounded-xl hover:bg-[#2a2a2a] transition-colors"
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm text-gray-300">
            <ChevronRight className="w-4 h-4 mr-2 text-[#FF5A36]" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function StepCard({ number, icon, title, description }: { number: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: parseInt(number) * 0.2 }}
      className="relative"
    >
      <div className="bg-[#1a1a1a] p-8 rounded-xl relative z-10 hover:bg-[#222222] transition-colors">
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
          <div className="w-12 h-12 bg-[#FF5A36] rounded-full flex items-center justify-center text-xl font-bold">
            {number}
          </div>
        </div>
        <div className="mt-8 text-center">
          <div className="mb-4 flex justify-center">{icon}</div>
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-gray-400">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}