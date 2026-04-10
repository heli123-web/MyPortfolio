import react from 'react'
function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-100 to-blue-100 flex items-center justify-center px-5">
      
      <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-2xl w-full text-center">
        
        <h1 className="text-4xl font-bold mb-6">📞 Contact Me</h1>
        <p className="text-gray-600 mb-8">
          Feel free to reach out for projects, internships or collaboration 🤝
        </p>

       
        <div className="space-y-4 text-lg">

          <div className="flex items-center justify-center gap-3 hover:scale-105 transition">
            <span className="text-2xl">📧</span>
            <p className="font-medium">dabhihelly@gmail.com</p>
          </div>

          <div className="flex items-center justify-center gap-3 hover:scale-105 transition">
            <span className="text-2xl">📱</span>
            <p className="font-medium">+91 6352179598</p>
          </div>

          <div className="flex items-center justify-center gap-3 hover:scale-105 transition">
            <span className="text-2xl">📍</span>
            <p className="font-medium">Ahmedabad, India</p>
          </div>

        </div>

       
        <div className="mt-8">
          <a
            href="mailto:dabhihelly@gmail.com"
            className="bg-lime-400 text-blue-900 px-6 py-3 rounded-full 
            shadow-lg 
            hover:bg-lime-600 transition"
          >
            Send Email 🚀
          </a>
        </div>

      </div>
    </div>
  );
}

export default Contact;