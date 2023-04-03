const Navbar = () => {
  return ( 
  <>
    <nav class="flex items-center justify-between flex-wrap p-4 border-b-2 border-blue-900">
  <div class="flex items-center flex-shrink-0 text-white mr-6">
    <img class="h-8 " src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png" alt="Your Company Logo" />
  </div>
  <div class="w-full block flex-grow lg:flex lg:items-center lg:w-auto">
    <div class="text-sm lg:flex-grow">
      {/* <!-- Add any other links or navigation items here --> */}
    </div>
    <div>
      <a href="/" class="inline-block text-sm px-4 py-2 leading-none border rounded text-blue-900 border-blue-900 hover:border-transparent hover:text-gray-800 hover:bg-white mt-4 lg:mt-0">Logout</a>
    </div>
  </div>
</nav>

  </> );
}
 
export default Navbar;