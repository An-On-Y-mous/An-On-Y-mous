/** Something a visitor could ask for, with a small line drawing of it. */
export interface Idea {
  readonly words: string;
  /** SVG paths inside a window of 220 by 140. The top 22 are its title bar. */
  readonly lines: string;
  readonly shade?: string;
  readonly dashes?: string;
}

/**
 * The first four are services from the portfolio website. The last one stays when motion is off:
 * an empty place that waits for the visitor.
 */
export const IDEAS: readonly Idea[] = [
  {
    words: 'a 3D website',
    lines: 'M110 45L141 63V99L110 117L79 99V63ZM79 63L110 81L141 63M110 81V117',
    shade: 'M79 63L110 81V117L79 99Z',
  },
  {
    words: 'a custom SaaS',
    lines: 'M52 22V140M14 42H38M14 58H38M14 74H38M68 42H124M68 122H204',
    shade: 'M76 122V98H94V122ZM106 122V78H124V122ZM136 122V90H154V122ZM166 122V60H184V122Z',
  },
  {
    words: 'an ERP system',
    lines:
      'M88 66H132V96H88ZM20 36H60V58H20ZM160 36H200V58H160ZM20 104H60V126H20ZM160 104H200V126H160ZM60 47H74V115H60M160 47H146V115H160M74 81H88M132 81H146',
    shade: 'M88 66H132V96H88Z',
  },
  {
    words: 'an online store',
    lines:
      'M16 38H72V90H16ZM82 38H138V90H82ZM148 38H204V90H148ZM16 104H58M82 104H124M148 104H190M16 118H36M82 118H102M148 118H168',
    shade: 'M16 38H72V90H16ZM82 38H138V90H82ZM148 38H204V90H148Z',
  },
  {
    words: 'your idea',
    lines: 'M110 68V94M97 81H123',
    dashes: 'M62 42H158V120H62Z',
  },
];
