interface AdSlotProps {
  id: string;
  className?: string;
  size: 'banner' | 'sidebar' | 'rectangle';
}

const AdSlot = ({ id, className = "", size }: AdSlotProps) => {
  const sizeStyles = {
    banner: "w-full h-24 max-w-4xl mx-auto",
    sidebar: "w-full h-64 max-w-sm",
    rectangle: "w-full h-48 max-w-lg mx-auto"
  };

  return (
    <div className={`bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center ${sizeStyles[size]} ${className}`}>
      <div className="text-center text-gray-500">
        <div className="text-sm font-body mb-1">Advertisement</div>
        <div className="text-xs text-gray-400">
          {size === 'banner' && '728 x 90'}
          {size === 'sidebar' && '300 x 250'}
          {size === 'rectangle' && '336 x 280'}
        </div>
      </div>
    </div>
  );
};

export default AdSlot;