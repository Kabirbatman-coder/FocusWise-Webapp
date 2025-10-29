// Focus Graph component - TRULY HORIZONTAL Personal Energy Signature Timeline
import { motion } from 'framer-motion';
import { useEnergy } from '../../hooks/useEnergy';
import { format } from 'date-fns';
import { BarChart3, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const FocusGraph = () => {
  const { dailyEnergyData, energyStats } = useEnergy();

  const maxEnergy = Math.max(...dailyEnergyData.map(d => d.energy));

  return (
    <motion.div 
      className="w-full cursor-pointer"
      style={{
        width: '100%', // Responsive width
        height: window.innerWidth >= 1024 ? '360px' : 'auto', // Responsive height
        backgroundColor: '#FFFFFF',
        border: '1px solid #E5E5E5',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        padding: '20px',
        overflow: 'hidden'
      }}
      whileHover={{ 
        scale: 1.02,
        y: -5,
        boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1)",
        borderColor: "#000"
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Header Row - Left-aligned label, Right-aligned score badge */}
      <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#000', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <span>Personal Energy Signature</span>
          </h3>
          <p style={{ fontSize: '12px', color: '#666666', marginTop: '4px' }}>
            Today's energy flow • {format(new Date(), 'MMM d, yyyy')}
          </p>
        </div>
        <div 
          className="text-center"
          style={{
            maxWidth: '56px',
            backgroundColor: '#F8F9FA',
            padding: '8px',
            borderRadius: '8px'
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#000' }}>
            {energyStats.average}/10
          </div>
          <p style={{ fontSize: '10px', color: '#666666' }}>Avg</p>
        </div>
      </div>

      {/* Chart Area - Responsive height: 120px mobile, 140px desktop */}
      <div 
        className="relative"
        style={{ 
          height: window.innerWidth >= 1024 ? '140px' : '120px', // Responsive chart height
          overflow: 'visible', // Only inside chart area
          marginBottom: '12px',
          width: 'calc(100% - 0px)' // Full card width minus horizontal padding (already accounted for in parent)
        }}
      >
        {/* Main Chart Container */}
        <div 
          className="bg-gray-50 rounded-lg relative"
          style={{ 
            height: window.innerWidth >= 1024 ? '140px' : '120px', // Responsive chart container height
            padding: '16px'
          }}
        >
          {/* Timeline Track */}
          <div className="relative h-full">
            {/* Background Line */}
            <div 
              className="absolute bg-gray-300"
              style={{
                top: '50%',
                left: '16px',
                right: '16px',
                height: '1px'
              }}
            ></div>
            
            {/* Energy Points Across Timeline */}
            <div className="absolute inset-0 flex items-center justify-between" style={{ padding: '0 16px' }}>
              {dailyEnergyData.map((data, index) => {
                const leftPosition = (index / (dailyEnergyData.length - 1)) * 100;
                const energyHeight = (data.energy / 10) * 50; // Max 50px height within 140px container
                
                return (
                  <motion.div
                    key={data.hour}
                    className="relative flex flex-col items-center group"
                    style={{ position: 'absolute', left: `${leftPosition}%` }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    {/* Energy Bar - Vertical from baseline */}
                    <motion.div
                      className={`w-2 bg-gradient-to-t ${data.color} rounded-t-full`}
                      style={{ 
                        height: `${energyHeight}px`,
                        position: 'absolute',
                        bottom: 'calc(50% + 1px)',
                        transformOrigin: 'bottom'
                      }}
                      initial={{ height: 0 }}
                      animate={{ height: `${energyHeight}px` }}
                      transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
                    />
                    
                    {/* Energy Point */}
                    <motion.div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${data.color} border border-white shadow-sm cursor-pointer`}
                      style={{ 
                        position: 'absolute',
                        bottom: `calc(50% + ${energyHeight}px)`
                      }}
                      whileHover={{ scale: 1.5 }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 + 0.4 }}
                    />
                    
                    {/* Hover Tooltip */}
                    <motion.div
                      className="absolute bg-black text-white pointer-events-none z-10"
                      style={{
                        top: '-28px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '10px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                        opacity: 0
                      }}
                      className="group-hover:opacity-100"
                      transition={{ duration: 0.2 }}
                    >
                      {data.energy}/10 Energy
                    </motion.div>
                    
                    {/* Time Label */}
                    <div 
                      style={{
                        position: 'absolute',
                        bottom: '-20px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '9px',
                        color: '#666666',
                        fontWeight: '500',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {data.time}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Legend Row - Single line with ellipsis */}
      <div 
        className="flex items-center justify-between"
        style={{ 
          fontSize: '12px',
          color: '#666666',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          marginBottom: '12px'
        }}
      >
        <span>Low Energy</span>
        <div className="flex items-center" style={{ gap: '12px' }}>
          <div className="flex items-center" style={{ gap: '4px' }}>
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-red-400 to-red-600"></div>
            <span>1-3</span>
          </div>
          <div className="flex items-center" style={{ gap: '4px' }}>
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
            <span>4-7</span>
          </div>
          <div className="flex items-center" style={{ gap: '4px' }}>
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-green-600"></div>
            <span>8-10</span>
          </div>
        </div>
        <span>High Energy</span>
      </div>

      {/* Stats Row - Bottom section within card */}
      <div className="grid grid-cols-2" style={{ gap: '12px' }}>
        <motion.div 
          className="text-center bg-green-50 rounded-lg"
          style={{ padding: '12px' }}
          whileHover={{ scale: 1.02, y: -1 }}
          transition={{ duration: 0.2 }}
        >
          <div style={{ fontSize: '16px', fontWeight: '600', color: '#16a34a' }}>{maxEnergy}/10</div>
          <div style={{ fontSize: '12px', color: '#666666' }}>Peak Energy</div>
        </motion.div>
        
        <motion.div 
          className={`text-center rounded-lg ${
            energyStats.trend === 'increasing' ? 'bg-green-50' :
            energyStats.trend === 'decreasing' ? 'bg-red-50' :
            'bg-gray-50'
          }`}
          style={{ padding: '12px' }}
          whileHover={{ scale: 1.02, y: -1 }}
          transition={{ duration: 0.2 }}
        >
          <div 
            className={`flex items-center justify-center ${
              energyStats.trend === 'increasing' ? 'text-green-600' :
              energyStats.trend === 'decreasing' ? 'text-red-600' :
              'text-gray-600'
            }`}
            style={{ 
              fontSize: '16px', 
              fontWeight: '600',
              gap: '4px'
            }}
          >
            {energyStats.trend === 'increasing' ? <TrendingUp className="w-3 h-3" /> :
             energyStats.trend === 'decreasing' ? <TrendingDown className="w-3 h-3" /> :
             <Minus className="w-3 h-3" />}
            <span style={{ fontSize: '14px', textTransform: 'capitalize' }}>{energyStats.trend}</span>
          </div>
          <div style={{ fontSize: '12px', color: '#666666' }}>Trend</div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FocusGraph;