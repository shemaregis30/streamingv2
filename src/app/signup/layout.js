
import localFont from 'next/font/local'


const sf = localFont({ src: '../../assets/SF-Pro.ttf' })

export default function Layout({ children }) {
  return (
      <div className={sf.className} style={{
        height: '100vh',
        width: '100vh',
        position: 'absolute',
        zIndex: '10',
        background: '#141414'
      }}>
        {children}
      </div>
  );
}
