export interface Person {
  id: string;
  name: string;
  nickname?: string;
  image?: string;
  hasPecca: boolean;
}

export const people: Person[] = [
  {
    id: "cigano",
    name: "Adryan",
    nickname: "O Cigano do Amor",
    image: "/goat.png",
    hasPecca: true,
  },
  {
    id: "kil",
    name: "Killian",
    nickname: "Pai de todos",
    image: "/kil.png",
    hasPecca: false,
  },
  {
    id: "kaylu",
    name: "Caio",
    nickname: "Kaylu",
    image: "/kaylu.png",
    hasPecca: true,
  },
  {
    id: "vitorio",
    name: "Vitorio",
    nickname: "Morceguinho",
    image: "/vitorio.png",
    hasPecca: true,
  },
];
