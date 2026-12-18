import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About Edinburgh mobile tyres | 24/7 Mobile Tyre Fitting in Edinburgh & The Lothians";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Learn about Edinburgh mobile tyres, our mobile tyre fitting standards (British Standard BSAU159 and UK MOT regulations), fully equipped vans, and 24/7 coverage across Edinburgh & The Lothians.");
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-gray-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            Edinburgh <span className="text-red-500">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/recent-jobs" className="text-sm text-gray-300 hover:text-white hidden sm:inline">Recent Jobs</Link>
            <Link to="/guides" className="text-sm text-gray-300 hover:text-white hidden sm:inline">Guides</Link>
            <a href="tel:0131 381 2432" className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-sm">Call 24/7: 0131 381 2432</a>
          </div>
        </div>
      </header>

      <section className="bg-gray-950 text-white py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full mb-4">About Our Service</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">About Edinburgh mobile tyres</h1>
          <p className="text-gray-300 max-w-2xl text-base sm:text-lg">
            Providing fast, reliable 24/7 mobile tyre fitting, puncture repairs, and locking wheel nut extraction across Edinburgh & The Lothians without the hassle of visiting a fixed tyre depot.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold">Mobile Workshop Convenience</h2>
          <p className="text-gray-700 leading-relaxed">
            Edinburgh mobile tyres operates mobile fitting vans equipped with commercial tyre changers, digital wheel balancers, high-output compressors, and torque-calibrated tools. Whether you are at home, at your workplace, or stranded at the roadside in Edinburgh, our technicians complete the entire replacement safely on-site.
          </p>
          <h2 className="text-2xl font-bold">Safety, Compliance &amp; Quality Standards</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>All puncture repairs strictly follow British Standard BSAU159 and UK MOT regulations.</li>
            <li>Every new tyre installation includes a fresh valve, electronic wheel balancing, and manufacturer-specified wheel nut torque tightening.</li>
            <li>Model-specific jacking pads are used to protect hybrid and electric vehicle battery trays.</li>
            <li>Old tyre casings are responsibly collected and recycled through licensed environmental carriers.</li>
          </ul>
          <h2 className="text-2xl font-bold">24/7 Dispatch &amp; Contact Details</h2>
          <p className="text-gray-700">
            <strong>Business Name:</strong> Expressfit Mobile Tyres<br /><strong>Address:</strong> 8 Calder Cres, Edinburgh, EH11 4JG<br /><strong>Google Maps Profile:</strong> <a href="https://maps.app.goo.gl/wLAne9EuF3ksyQRC7" target="_blank" rel="noopener noreferrer" className="text-red-600 font-semibold hover:underline">View Expressfit Mobile Tyres on Google Maps</a><br /><strong>Service Area:</strong> Edinburgh & The Lothians<br />
            <strong>24/7 Emergency &amp; Booking Line:</strong> <a href="tel:0131 381 2432" className="text-red-600 hover:text-red-500 font-bold">0131 381 2432</a><br />
            <strong>Email Enquiries:</strong> info@expressfitmobiletyres.co.uk
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <Link to="/recent-jobs" className="text-red-600 hover:text-red-500 font-semibold">View Recent Local Jobs -&gt;</Link>
          <Link to="/areas" className="text-red-600 hover:text-red-500 font-semibold">Browse 100 Coverage Areas -&gt;</Link>
          <Link to="/privacy-policy" className="text-gray-600 hover:underline">Privacy Policy</Link>
          <Link to="/terms" className="text-gray-600 hover:underline">Terms of Service</Link>
        </div>
      </main>
    </div>
  );
}