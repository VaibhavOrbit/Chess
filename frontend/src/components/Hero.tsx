
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
    const navigate = useNavigate();
    
  return (
    <div className="flex flex-col gap-4 h-[50vh] md:h-[75vh] size-screen mx-auto justify-center items-center">
        {/* top */}
        <div className="text-center text-white space-y-6">
            <div className='md:text-5xl text-3xl font-bold mx-auto w-3/5'>
                <div className='  ' >
                    Don't Play with her heart  Play chess with her insted
                </div>
            </div>

            <div>
                <div className='md:text-3xl text-xl  py-4 hover:bg-pink-800  bg-pink-900  max-w-50  mx-auto rounded-4xl cursor-pointer '>
                    <span onClick={()=>{
                        navigate("/game")
                    }}>
                        Play Now
                    </span>
                </div>
            </div>
        </div>
    </div>
  )
}
