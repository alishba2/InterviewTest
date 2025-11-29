import React from 'react';

const Newsletter = () => {
     return (
          <div className="w-full py-16 bg-white">
               <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-medium text-gray-900 mb-4">Newsletter</h2>
                    <p className="text-gray-600 mb-8">Invite customers to join your mailing list.</p>

                    <form className="max-w-md mx-auto flex gap-4">
                         <input
                              type="email"
                              placeholder="Email address"
                              className="flex-1 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:border-black transition-colors"
                              required
                         />
                         <button
                              type="submit"
                              className="bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition-colors whitespace-nowrap"
                         >
                              Sign up
                         </button>
                    </form>
               </div>
          </div>
     );
};

export default Newsletter;
