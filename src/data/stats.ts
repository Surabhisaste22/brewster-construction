/** Real numbers from the Pinnacle custom estate ("Behind the Build"). */
export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export const buildStatsProject = 'custom-estate-pinnacle';

export const buildStats: Stat[] = [
  { value: 65, label: 'trades & suppliers coordinated' },
  { value: 140, label: 'yards of concrete' },
  { value: 470, suffix: '+', label: 'tons of stone' },
  { value: 50, label: 'windows & doors' },
  { value: 7700, label: 'feet of electrical wire' },
  { value: 390, label: 'sheets of drywall' },
  { value: 470, label: 'sq ft of tile' },
  { value: 1100, label: 'sq ft of epoxy flooring' },
  { value: 200, label: 'gallons of paint & stain' },
  { value: 710, label: 'feet of fencing & railing' },
  { value: 38, label: 'cabinets & millwork items' },
  { value: 8, label: 'black walnut beams' },
];
