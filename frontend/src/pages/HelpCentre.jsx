import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HELP_FAQS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';

const HelpCentre = () => {
  const navigate = useNavigate();
  const [openId, setOpenId] = useState(HELP_FAQS[0].id);

  return (
    <AppShell>
      <TopBar title="Help centre" showBack backTo="/home" />

      <div className="p-4 flex flex-col gap-4">
        <Card className="bg-coral-light/60 border-coral/30 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-coral-dark font-bold text-[15px]">
            <Icon name="sos" size={18} />
            Need urgent blood right now?
          </div>
          <p className="text-[14px] text-charcoal-muted">
            Raise an Emergency SOS to notify nearby verified donors and blood banks at once.
          </p>
          <Button variant="sos" size="sm" onClick={() => navigate('/sos')}>
            Raise an SOS
          </Button>
        </Card>

        <h2 className="text-[16px] font-bold text-charcoal">Frequently asked questions</h2>

        <div className="flex flex-col gap-2.5">
          {HELP_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <Card key={faq.id} padding="p-0" className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[54px] px-4 py-3 flex items-center justify-between gap-3 text-left font-semibold text-[15px] text-charcoal cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <Icon
                    name={isOpen ? 'minus' : 'plus'}
                    size={18}
                    className="text-teal shrink-0"
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-[14px] text-charcoal-muted leading-relaxed border-t border-borderSoft/60 pt-3">
                    {faq.a}
                  </p>
                )}
              </Card>
            );
          })}
        </div>

        <Card className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[15px] font-bold text-charcoal">National blood helpline</p>
            <p className="text-[13px] text-charcoal-subtle">e-RaktKosh / 24×7 support</p>
          </div>
          <a
            href="tel:104"
            className="min-h-[48px] px-4 rounded-[10px] bg-teal text-white font-semibold text-[15px] inline-flex items-center gap-1.5"
          >
            <Icon name="call" size={16} />
            104
          </a>
        </Card>
      </div>
    </AppShell>
  );
};

export default HelpCentre;
