

import styles from  './Header.module.scss';
import Image from 'next/image';

const Header = () => {
  return (
    <header className={styles.header}>
        <div className="py-2 flex items-center justify-center" >
          <Image
        src={'/Logo.svg'}
        alt='Logo'
        height={60}
        width={60}
        />
        </div>
         <div className="pb-2 pt-5 flex items-center justify-center ">
          <Image
        src={'/alkye.png'}
        alt='alkye'
        width={90}
        height={90}
        />
        </div>
        <p className={styles.header_text}>The easiest test you will ever do</p>
    </header>
  )
}

export default Header
