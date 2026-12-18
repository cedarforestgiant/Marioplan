export default function MyStory() {
  return (
    <section id="my-story" aria-labelledby="my-story-title" className="border-t border-border py-14 scroll-mt-20">
      <h2 id="my-story-title" className="text-2xl font-normal tracking-[-0.01em]">My story</h2>
      <div className="mt-6 max-w-2xl space-y-5 text-[17px] leading-relaxed text-foreground/85">
        <p>
          My father was dying, and his insurer had refused to cover his medications. After days of trying to reach them,
          I got through to a regional manager and asked what the denial required of us. Her answer: “If your doctor really
          wanted you to have this medicine, he would make sure you got it.” When I asked what she meant, she said it again, slowly.
        </p>
        <p>She had committed a script to heart, and couldn’t or wouldn’t help us.</p>
        <p>
          The hospital’s first appeal had already failed, and the next one was our last real chance. I’m not an insurance
          expert, so I used AI to work through my dad’s records and the insurer’s requirements and obligations, and refined
          an appeals letter over many rounds.
        </p>
        <p>Fortunately for us, the appeal succeeded.</p>
        <p>
          I should have felt relief. Instead I was chagrined. Caregiving is already a part time job, and families facing a
          fatal prognosis shouldn’t need their deepest zeal to get drugs they qualify for. Doctors and pharmacists shouldn’t
          have to moonlight as transcriptionists to shepherd appeals processes either. AI is what got us through. But it’s a
          tool, not a fix, and insurers can use it too. So until the system changes, patients and their care teams may want
          to learn to use it better than they do. That’s why I built Marioplan.
        </p>
      </div>
    </section>
  );
}
