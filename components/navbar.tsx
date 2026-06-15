import { Separator } from "@/components/ui/separator"

const Navbar = () => {
    return (
        <header className=" ">
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a className="flex title-font font-medium items-center  mb-4 md:mb-0">
      <span className="ml-3 text-[48px] font-heading">Signal</span>
    </a>
    <nav className="ml-12 flex flex-wrap items-center text-[16px] text-[#C4C7C8] justify-center">
      <a className="mr-10 ">Feed</a>
      <a className="mr-10 ">Digest</a>
      <a className="mr-10 ">Event</a>
      <a className="mr-10 ">Saved</a>
    </nav>
    <button className="ml-auto inline-flex items-center  border-[0.2px] border-[#444748] py-2 px-4 focus:outline-none text-[#E5E1E4]  rounded text-base mt-4 md:mt-0 ">SIGN IN
    </button>
  </div>
  <Separator className="bg-[#444748]" />
</header>
    )
}

export default Navbar