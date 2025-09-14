import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

const FeaturedPackage = () => {
  const features = [
    'Degresare & decontaminare completă',
    'Polish în 2 pași pentru eliminarea zgarieturilor',
    'Protecție ceramică 6 luni',
    'Correzione 50-60% zgârieturi fine',
    'Tratare anvelope și jante',
    'Finisare cu ceară premium',
  ];

  const handleBookPackage = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-dark-card to-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Star className="w-5 h-5 text-primary mr-2" />
              <span className="text-primary font-inter font-medium">Cel Mai Popular</span>
            </div>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
              Pachet <span className="text-primary">CORRECTION</span>
            </h2>
            <p className="font-inter text-lg text-text-muted">
              Pachetul nostru premium pentru restaurarea completă a vopselei mașinii tale
            </p>
          </div>

          <div className="bg-background rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Promo Badge */}
            <div className="absolute top-0 right-8 bg-primary text-background px-6 py-2 rounded-b-xl font-poppins font-semibold">
              10% Reducere Prima Lucrare!
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl font-poppins font-bold text-primary">1500</span>
                  <span className="text-2xl font-poppins font-medium text-text-muted ml-2">lei</span>
                </div>

                <div className="space-y-4 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <span className="font-inter text-text-muted">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleBookPackage}
                  className="w-full bg-primary hover:bg-accent-hover text-background font-poppins font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-gold-lg animate-pulse-gold"
                >
                  Rezervă Pachetul Complet Azi
                </button>

                <p className="font-inter text-sm text-text-muted text-center mt-4">
                  Durată: 6-8 ore · Garanție: 6 luni protecție
                </p>
              </div>

              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Before and After Car Detailing"
                  className="rounded-2xl shadow-gold w-full"
                />
                <div className="absolute -bottom-4 -right-4 bg-primary text-background rounded-xl p-4 shadow-gold">
                  <div className="font-poppins font-bold text-lg">50-60%</div>
                  <div className="font-inter text-sm">Reducere Zgârieturi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackage;