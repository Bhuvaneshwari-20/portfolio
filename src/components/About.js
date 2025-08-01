import AboutImg from '../assets/img3.png.jpg';
export default function About(){
    return<section className='flex  bg-gray-900 px-5'>
    <div className='w-1/2'>
        <img src={AboutImg}/>
    </div>
    <div className='w-1/2 flex justify-center'>
    <div className='flex flex-col justify-center pl-4'>
        <h1 className='text-green-400  uppercase font-semibold text-2xl border-b-2  mb-5 w-[130px]'>Who am I?</h1>
        <p className='text-white text-3xl md:text-4xl font-bold mb-4'>   I'm Bhuvaneshwari, a Full Stack Developer</p>
         <p className="text-gray-300 leading-relaxed mb-6">
            Passionate about creating dynamic and responsive websites using modern frontend and backend technologies.
            With a background in Computer Applications, I bring strong problem-solving and team collaboration skills to every project.
          </p>
    </div>
        
    </div>
    </section>
}