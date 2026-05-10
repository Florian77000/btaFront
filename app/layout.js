import '../app/globals.css'
import Header from './components/Header'
import Footer from './components/Footer'

export const metadata = {
  title: "new", //titre de l'application
  description: "Exemple App", //pour le referencement (SEO) utilisé par les moteurs de recherche
  icons: {
    icon: '/icone.ico', // chemin relatif depuis /public
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className='bg-gray-50 min-h-screen flex flex-col justify-between '>
          <Header />
          <main>{children}</main>
          <Footer />
        </div> 
      </body>
    </html>
  );
}