import { useState } from 'react';
import { Search, ShieldCheck, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/layout/Layout';

const Verification = () => {
  const [certificateNumber, setCertificateNumber] = useState('');
  const [surname, setSurname] = useState('');
  const [verified, setVerified] = useState<boolean | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo verification - in real app this would call an API
    if (certificateNumber && surname) {
      setVerified(true);
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,hsl(185,75%,42%)_0%,transparent_50%)]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-ocean-surface flex items-center justify-center">
              <ShieldCheck className="h-10 w-10 text-white" />
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Certificate Verification
            </h1>
            <p className="text-xl text-white/80">
              Verify the authenticity of certificates issued by Lerus Training. 
              Enter the certificate details below to confirm its validity.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Form */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="premium-card p-8 md:p-12">
              <form onSubmit={handleVerify} className="space-y-6">
                <div>
                  <label htmlFor="certificate" className="block text-sm font-medium text-foreground mb-2">
                    Certificate Number *
                  </label>
                  <Input
                    id="certificate"
                    type="text"
                    placeholder="e.g., 01/001/2026"
                    value={certificateNumber}
                    onChange={(e) => setCertificateNumber(e.target.value)}
                    className="h-14 text-lg"
                    required
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    Enter the certificate number without spaces
                  </p>
                </div>

                <div>
                  <label htmlFor="surname" className="block text-sm font-medium text-foreground mb-2">
                    Surname *
                  </label>
                  <Input
                    id="surname"
                    type="text"
                    placeholder="As stated in the certificate"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    className="h-14 text-lg"
                    required
                  />
                </div>

                <Button type="submit" className="w-full btn-hero h-14 text-lg">
                  <span className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Verify Certificate
                  </span>
                </Button>
              </form>

              {verified !== null && (
                <div className={`mt-8 p-6 rounded-xl ${verified ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  {verified ? (
                    <div className="flex items-start gap-4">
                      <ShieldCheck className="h-8 w-8 text-green-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-display text-lg font-semibold text-green-900 mb-2">
                          Certificate Verified
                        </h3>
                        <p className="text-green-700">
                          This certificate has been verified as authentic and was issued by Lerus Training.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-4">
                      <AlertCircle className="h-8 w-8 text-red-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-display text-lg font-semibold text-red-900 mb-2">
                          Certificate Not Found
                        </h3>
                        <p className="text-red-700">
                          We couldn't verify this certificate. Please check the details and try again.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-12 text-center">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Need Help?
              </h3>
              <p className="text-muted-foreground mb-4">
                If you're having trouble verifying a certificate, please contact our support team.
              </p>
              <a href="mailto:verification@lerus.com" className="text-accent hover:underline">
                verification@lerus.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Verification;
