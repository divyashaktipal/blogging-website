const About = () => {
  return (
    <section className="py-12 bg-grey rounded-lg">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="font-gelasio text-3xl font-bold mb-4">About BlogHub</h2>
        
        <p className="text-dark-grey text-lg mb-6">
          BlogHub is a modern blogging platform where writers share stories, ideas, and insights with a global community. 
          Our mission is to make quality content accessible to everyone.
        </p>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <p className="font-bold text-3xl text-purple">10K+</p>
            <p className="text-dark-grey">Authors</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-3xl text-purple">50K+</p>
            <p className="text-dark-grey">Articles</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-3xl text-purple">1M+</p>
            <p className="text-dark-grey">Readers</p>
          </div>
        </div>

        <h3 className="font-gelasio text-2xl font-bold mb-4">Features</h3>
        <ul className="space-y-2 text-dark-grey">
          <li className="flex items-center gap-2">
            <i className="fi fi-rr-check text-purple"></i>
            Write and publish blogs easily
          </li>
          <li className="flex items-center gap-2">
            <i className="fi fi-rr-check text-purple"></i>
            Discover content from creators worldwide
          </li>
          <li className="flex items-center gap-2">
            <i className="fi fi-rr-check text-purple"></i>
            Engage with community through comments
          </li>
          <li className="flex items-center gap-2">
            <i className="fi fi-rr-check text-purple"></i>
            Track your blog analytics
          </li>
        </ul>
      </div>
    </section>
  );
};

export default About;
