import logo from '../assets/images/logo.svg';
import Cart from './Cart';
import HamburgerMenu from '../assets/images/icon-menu.svg?react'

const links = [
  { id: 1, text: 'Collections' },
  { id: 2, text: 'Men' },
  { id: 3, text: 'Women' },
  { id: 4, text: 'About' },
  { id: 5, text: 'Contact' },
];
export default function Navbar({ styles }) {
  return (
    <div className='flex items-center justify-between w-full'>
      <div className='flex md:gap-20 items-center'>
        <HamburgerMenu className='md:hidden'/>
        <img
          src={logo}
          alt='sneakers-logo'
          className='md:w-[150px] w-[100px] h-[20px] md:ml-0 ml-4'
        />
        <nav className='max-st:hidden'>
          <ul
            className={`flex gap-5 md:gap-7 lg:gap-10 ${styles} items-center`}
          >
            {links.map((link) => (
              <li className='text-sm text-dark-grayish-blue group relative' key={link.id}>
                <div className='w-full'>
                  <a href=''>{link.text}</a>
                  <span className='group-hover:bg-orange h-1 w-full absolute top-14 left-0'></span>
                </div>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Cart />
    </div>
  );
}
