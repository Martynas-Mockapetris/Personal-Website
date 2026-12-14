const Contact = () => {
  return (
    <div id='contact' className="h-screen flex flex-col items-center justify-center ">
      <h2 className="text-4xl font-light md:mb-32 mb-24">Connect with me</h2>
      <form className="flex flex-col lg:space-y-12 space-y-8 ">
        <input type="email" placeholder="Your email" className="md:w-125 w-82.5 h-13 pl-3 text-lg outline-0 border border-red-500 dark:border-yellow-500 placeholder-gray-600 dark:placeholder-yellow-500/50 transition-colors duration-500" />
        <textarea
          placeholder="Message"
          className="md:w-125 w-82.5 h-13 pl-3 text-lg outline-0 border border-red-500 dark:border-yellow-500 placeholder-gray-600 dark:placeholder-yellow-500/50 min-h-50 max-h-100 resize-y p-3 custom-scrollbar transition-colors duration-500"
        ></textarea>
        <input
          type="submit"
          value="Send Message"
          className="md:w-125 w-82.5 h-13 pl-3 text-lg outline-0 bg-red-500 dark:bg-yellow-500 text-white dark:text-gray-900 uppercase font-extrabold cursor-pointer tracking-wide shadow-md shadow-gray-700/20 dark:shadow-yellow-500/20 transition-colors duration-500"
        />
      </form>
    </div>
  );
};

export default Contact;
