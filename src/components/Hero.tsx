import React from 'react';
import { ArrowRight, Shield, Truck, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Todo para tu
              <span className="text-yellow-400"> Construcción</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Los mejores materiales de construcción al mejor precio. 
              Calidad garantizada y entrega rápida para todos tus proyectos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors">
                <span>Ver Catálogo</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors">
                Contactar Asesor
              </button>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop"
              alt="Materiales de construcción"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <Shield className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Calidad Garantizada</h3>
            <p className="text-blue-100">Productos certificados de las mejores marcas</p>
          </div>
          <div className="text-center">
            <Truck className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Entrega Rápida</h3>
            <p className="text-blue-100">Envío gratuito en compras mayores a $100</p>
          </div>
          <div className="text-center">
            <Award className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">15 Años de Experiencia</h3>
            <p className="text-blue-100">Líderes en el mercado de materiales</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;