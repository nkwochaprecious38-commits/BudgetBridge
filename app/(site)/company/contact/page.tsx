import { ContactForm } from '@/components/site/forms';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (<>
    <section className="bg-gradient-to-b from-mist to-white py-20 text-center"><div className="wrap"><h1 className="h1 !text-[40px] sm:!text-[56px]">Anything we can help you with?</h1><p className="lede mx-auto mt-5 max-w-xl">Your questions, no matter how big or small, are always welcome. Feel free to reach out to us.</p></div></section>
    <section className="pb-24"><div className="wrap max-w-xl"><div className="card p-8"><h2 className="mb-6 text-[24px] font-medium">Contact Us</h2><ContactForm /></div></div></section>
  </>);
}
