import Navbar from './Navbar';

export default function Header() {
  return (
    <header className='flex flex-col gap-7 items-center mx-auto w-[90%] md:pt-5 py-3 md:mb-20 max-w-[1100px]'>
      <Navbar/>
      <hr className='border-t-2 border-grayishblue opacity-12 w-full md:block hidden' />
    </header>
  );
}
