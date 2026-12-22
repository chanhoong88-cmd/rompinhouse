import type { Slot } from './gallery';
import { block2, shapedAround } from './services';

export const experiences = {
  crumb: 'Experiences',
  eyebrow: "Fraser's Hill",
  title: 'Slow hours',
  lede: 'Herbs to pick, tea to blend, and afternoons with nothing to rush.',
  intro:
    'Ask about these when you enquire. Nothing is added to the stay until we confirm it with you.',
  hosting: block2,
  shaped: shapedAround,
  items: [
    {
      id: 'tea',
      slot: 'experience-tea' as Slot,
      title: 'A Cup of Bloom',
      paragraphs: [
        'A Cup of Bloom is our herb picking and tea blending. Guests are welcome to pick herbs from the garden and blend their own tea. Walk the herb beds, choose the leaves and flowers you like, and make a cup that is yours alone.',
        'Then slow down over the first pot, and notice what the garden gave it.',
      ],
    },
    {
      id: 'the-garden',
      slot: 'experience-garden' as Slot,
      title: 'The Blossom Patch',
      paragraphs: [
        'The Blossom Patch, our English garden, wraps the bungalow: borders, herbs and tall trees around the house. The same herbs that scent the beds find their way to the kitchen and the teapot.',
        'This is a misty morning beside the house. Closer photographs of the borders will follow.',
      ],
    },
    {
      id: 'slow-afternoons',
      slot: 'experience-slow' as Slot,
      title: 'Slow afternoons',
      paragraphs: [
        'Sometimes the best part of a stay is doing very little, slowly.',
        'A green armchair, an open book, a window onto the trees, and a pot of your own tea. The hill keeps its own pace, and the house keeps it with you. Time that is not filled in.',
      ],
    },
  ],
};
