import type { SimId } from '../../data/types'
import Bohr from './Bohr'
import Decay from './Decay'
import Gas from './Gas'
import Ohm from './Ohm'
import Pendulum from './Pendulum'
import Photo from './Photo'
import Projectile from './Projectile'
import Refraction from './Refraction'
import Wave from './Wave'

export const SIMS: Record<SimId, { title: string; Component: () => React.JSX.Element }> = {
  projectile: { title: 'Шидэлт', Component: Projectile },
  pendulum: { title: 'Дүүжин', Component: Pendulum },
  ohm: { title: 'Цахилгаан хэлхээ', Component: Ohm },
  wave: { title: 'Долгионы давхцал', Component: Wave },
  refraction: { title: 'Гэрлийн хугарал', Component: Refraction },
  gas: { title: 'Идеал хий', Component: Gas },
  photo: { title: 'Фотоэффект', Component: Photo },
  bohr: { title: 'Борын атом', Component: Bohr },
  decay: { title: 'Цацраг идэвхт задрал', Component: Decay },
}
