import { logo } from "@/assets/images/images";
import Images from "@/shared/components/atoms/Image";

export default function Home() {
  return (
    <div className="h-[100vh] bg-brand-primary/50">
      <h1 className="text-4xl font-bold text-center mt-10 text-brand-primary">اهلا بكم بي DORE coffee</h1>
      <h1 className="text-4xl font-bold text-center mt-10 text-brand-secondary">اهلا بكم بي DORE coffee</h1>
      <h1 className="text-4xl font-bold text-center mt-10 text-brand-gold">اهلا بكم بي DORE coffee</h1>
      <h1 className="text-4xl font-bold text-center mt-10 text-brand-beige">اهلا بكم بي DORE coffee</h1>
      <Images src={logo} alt="logo" className="flex justify-center items-center" height={100} />
    </div>
  );
}
