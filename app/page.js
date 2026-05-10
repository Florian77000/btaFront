import Menu from "./components/Menu";

export default function Home() {
  return (

   
    <div className='flex'>
    {/* partie menu */}
      <Menu />

    {/* partie centrale  */}
      <div className='flex flex-col pl-10 pr-10 gap-10 w-full'> 
        <div className='flex items-center'>
          <h1>Bonjour Florian !</h1>
        </div>
        <div className='flex flex-row justify-between gap-4 items-center rounded-xl'>
          <div className='bg-blue-300 h-45 w-70 rounded-xl shadow-xl p-5'>
            <h3>Distance parcourus</h3>
            <p>70 Kms</p>
          </div>
          <div className='bg-blue-300 h-45 w-70 rounded-xl shadow-xl p-5'>
            <h3>Vitesse moyenne</h3>
            <p>20 Km</p>
          </div>
          <div className='bg-blue-300 h-45 w-70 rounded-xl shadow-xl p-5'>
            <h3>Frequence moyenne</h3>
            <p>145 bpm</p>
          </div>
          <div className='bg-blue-300 h-45 w-70 rounded-xl shadow-xl p-5'>
            <h3>Cadence moyenne</h3>
            <p>85</p>
          </div>
        </div>

        
          <div className='flex flex-col h-50 justify-between bg-white rounded-xl w-full'>
            <div>
              <h2>Objectif</h2>
              <p className='border ml-10 mr-10 opacity-30'></p>
            </div>
            <div className='flex justify-center gap-10'>
              <p>500kms en juin</p>
              <p>Progression : 320 / 500 kms</p>
            </div>
            <button className="flex w-50 border justify-center items-center rounded-2xl p-1 bg-white text-purple-500">
                <img  className='h-10' src="/ia.png" />
                <p>Analyse donnée</p>
              </button>
          </div>
        
        
      </div>
    </div>
  );
}
