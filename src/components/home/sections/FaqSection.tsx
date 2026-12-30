"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Plus, X } from "lucide-react";
import "./FaqSection.css";

const FAQS = [
  ["What kind of hotel is The Golden Gate Hotel?", "We are a 3-star hotel situated in Noida in Sector 31. Our facility provides not only hotel room accommodation but also guest house accommodation."],
  ["Where exactly is the Golden Gate Hotel located?", "The Golden Gate Hotel is located in Block C-1/5, Sector 31, Noida, Gautam Buddha Nagar, Uttar Pradesh – 201301."],
  ["Is it possible to provide me with some cheaper rooms for a short duration?", "Yes, we do have some affordable hotel rooms for your short-term and long-term stays, which cost less than any other 3-star hotel in that particular area."],
  ["Is The Golden Gate Hotel good for family stays?", "Yes, our rooms and services are built for families, couples, and solo travellers. The hotel stays quiet and secure at all hours."],
  ["Do you have banquet hall for weddings and parties?", "Yes, we have a banquet hall for weddings, engagements, birthdays, and corporate events, priced to be one of the more affordable options in Noida."],
  ["Is it cheaper than other banquet hall in Noida?", "Yes, we make sure that we don’t cut down on our banquet hall prices, thus ensuring that you are not forced to compromise on either the venue or the budget."],
  ["Which facilities come along with the room rate?", "Wi-Fi connection, air conditioning, daily cleaning service and comfortable bed are some of the facilities which come along with the room rent."],
  ["Is your hotel suitable for business travelers?", "Yes, we have quiet rooms and working internet connection which suits the needs of business travelers; moreover, we have room for holding small meetings."],
  ["Can I hire the banquet hall for my birthday party other than weddings?", "Of course, we will be able to provide you with the banquet hall for smaller events such as birthdays, kitty parties, office parties, and weddings."],
  ["Is the Golden Gate Hotel safe for female solo travelers?", "Yes, our employees monitor the safety of our guests 24/7; the hotel is safe and tranquil place for all our guests including the solo travelers."],
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const faqListRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const answerRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const lastPointerTypeRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const faqList = faqListRef.current;
    if (!faqList) return;

    const measureFaqHeight = () => {
      const closedItemsHeight = buttonRefs.current.reduce((total, button, index) => {
        if (!button) return total;

        const item = itemRefs.current[index];
        const borderBottomWidth = item ? Number.parseFloat(getComputedStyle(item).borderBottomWidth) || 0 : 0;
        return total + button.getBoundingClientRect().height + borderBottomWidth;
      }, 0);

      const tallestAnswerHeight = answerRefs.current.reduce(
        (tallest, answer) => Math.max(tallest, answer?.getBoundingClientRect().height ?? 0),
        0,
      );

      faqList.style.minHeight = `${Math.ceil(closedItemsHeight + tallestAnswerHeight)}px`;
    };

    measureFaqHeight();

    const resizeObserver = new ResizeObserver(measureFaqHeight);
    buttonRefs.current.forEach((button) => button && resizeObserver.observe(button));
    answerRefs.current.forEach((answer) => answer && resizeObserver.observe(answer));

    return () => {
      resizeObserver.disconnect();
      faqList.style.removeProperty("min-height");
    };
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    lastPointerTypeRef.current = event.pointerType;
  };

  const handlePointerEnter = (index: number, event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") {
      setOpenIndex(index);
    }
  };

  const handleClick = (index: number) => {
    const wasMouseClick = lastPointerTypeRef.current === "mouse";
    lastPointerTypeRef.current = null;

    if (wasMouseClick) {
      setOpenIndex(index);
      return;
    }

    setOpenIndex(index);
  };

  return (
    <section className="section-seven" aria-labelledby="faq-title">
      <div className="section-seven-inner home-content-container">
        <div className="faq-intro">
          <h2 id="faq-title" className="section-seven-title">Frequently Asked <em>Questions.</em></h2>
        </div>
        <div className="faq-list" ref={faqListRef}>
          {FAQS.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={question} ref={(element) => { itemRefs.current[index] = element; }}>
                <button
                  className="faq-question"
                  type="button"
                  aria-expanded={isOpen}
                  ref={(element) => { buttonRefs.current[index] = element; }}
                  onPointerDown={handlePointerDown}
                  onPointerEnter={(event) => handlePointerEnter(index, event)}
                  onClick={() => handleClick(index)}
                >
                  <span className="faq-question-content">
                    <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                    <span>{question}</span>
                  </span>
                  <span className="faq-toggle" aria-hidden="true">{isOpen ? <X size={17} strokeWidth={1.5} /> : <Plus size={17} strokeWidth={1.5} />}</span>
                </button>
                <div className={`faq-answer-wrap${isOpen ? " is-open" : ""}`} aria-hidden={!isOpen}>
                  <div className="faq-answer-clip">
                    <p className="faq-answer" ref={(element) => { answerRefs.current[index] = element; }}>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
