/** GitHub shrinks a wide picture on a phone until it is unreadable, so each one is drawn twice. */
export interface Screen {
  readonly name: 'wide' | 'phone';
  readonly width: number;
  readonly padding: number;
  /** Text sizes by role, in the units of the picture. */
  readonly text: {
    readonly heading: number;
    readonly title: number;
    readonly body: number;
    readonly small: number;
  };
}

export const WIDE: Screen = {
  name: 'wide',
  width: 860,
  padding: 40,
  text: { heading: 18, title: 24, body: 15, small: 13.5 },
};

export const PHONE: Screen = {
  name: 'phone',
  width: 400,
  padding: 18,
  text: { heading: 17, title: 22, body: 15, small: 14 },
};

export const SCREENS = [WIDE, PHONE] as const;
