import {
    ShieldCheck,
    Truck,
    RotateCcw,
  } from "lucide-react";
  
  const features = [
    {
      title: "Free Delivery",
      sub: "Orders over $50",
      icon: Truck,
    },
    {
      title: "Secure Payment",
      sub: "256-bit SSL",
      icon: ShieldCheck,
    },
    {
      title: "Easy Returns",
      sub: "30 Day Policy",
      icon: RotateCcw,
    },
  ];
  
  const ProductFeatures = () => {
    return (
      <div className="grid grid-cols-3 gap-4">
  
        {features.map((feature) => {
  
          const Icon = feature.icon;
  
          return (
            <div
              key={feature.title}
              className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              p-5
              text-center
              "
            >
              <Icon
                className="mx-auto mb-4 text-violet-400"
              />
  
              <h4 className="font-medium">
                {feature.title}
              </h4>
  
              <p className="mt-2 text-xs text-white/35">
                {feature.sub}
              </p>
  
            </div>
          );
        })}
  
      </div>
    );
  };
  
  export default ProductFeatures;