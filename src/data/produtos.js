import hamburguer from "../assets/img/hamburguer.png";
import pizzaPortuguesa from "../assets/img/pizza_portuguesa.png";
import brownie from "../assets/img/brownie.png";
import sucoNatural from "../assets/img/suco_natural.png";
import pizzaPepperoni from "../assets/img/pizza_pepperoni.png";
import saladaCaesar from "../assets/img/salada_caesar.png";
import lasanha from "../assets/img/lasanha_a_bolonhesa.png";
import cheesecake from "../assets/img/cheesecake_frutas_vermelhas.png";
import chaHibisco from "../assets/img/cha_hibisco.png";
import batataFrita from "../assets/img/batata_frita_crocante.png";
import milkshake from "../assets/img/milkshake_ovomaltine.png";
import wrapFrango from "../assets/img/wrap_frango.png";

export default [
    {
        id: 1,
        nome: "Hambúrguer Artesanal",
        descricao: "Pão brioche, carne 180g, queijo cheddar, cebola caramelizada e molho especial.",
        preco: 22.9,
        categoria: "pratos",
        image: hamburguer,
        destaque: true,
        tags: ["carne", "cheddar"]
    },
    {
        id: 2,
        nome: "Pizza Portuguesa",
        descricao: "Molho de tomate, mussarela, presunto, ovos e azeitonas.",
        preco: 39.9,
        categoria: "pratos",
        image: pizzaPortuguesa,
        tags: ["pizza", "presunto"]
    },
    {
        id: 3,
        nome: "Brownie Gelado",
        descricao: "Brownie de chocolate servido com sorvete de baunilha.",
        preco: 14.5,
        categoria: "sobremesas",
        image: brownie,
        tags: ["chocolate", "sorvete"]
    },
    {
        id: 4,
        nome: "Suco Natural",
        descricao: "Suco de laranja prensado na hora (500ml).",
        preco: 8.5,
        categoria: "bebidas",
        image: sucoNatural,
        tags: ["natural", "sem_acucar"]
    },
    {
        id: 5,
        nome: "Pizza Pepperoni",
        descricao: "Clássica pizza com pepperoni crocante e muito queijo.",
        preco: 41.0,
        categoria: "pratos",
        image: pizzaPepperoni,
        tags: ["pizza", "apimentado"]
    },
    {
        id: 6,
        nome: "Salada Caesar",
        descricao: "Alface, frango grelhado, croutons e molho Caesar.",
        preco: 25.0,
        categoria: "pratos",
        image: saladaCaesar,
        tags: ["salada", "leve"]
    },
    {
        id: 7,
        nome: "Lasanha à Bolonhesa",
        descricao: "Lasanha caseira com molho bolonhesa e queijo gratinado.",
        preco: 34.5,
        categoria: "pratos",
        image: lasanha,
        tags: ["massa", "comfort_food"]
    },
    {
        id: 8,
        nome: "Cheesecake de Frutas Vermelhas",
        descricao: "Base crocante e cobertura de frutas vermelhas frescas.",
        preco: 16.0,
        categoria: "sobremesas",
        image: cheesecake,
        tags: ["doce", "frutas"]
    },
    {
        id: 9,
        nome: "Chá Gelado de Hibisco",
        descricao: "Refrescante, levemente cítrico, servido com gelo.",
        preco: 7.5,
        categoria: "bebidas",
        image: chaHibisco,
        tags: ["refresco", "vegano"]
    },
    {
        id: 10,
        nome: "Batata Frita Crocante",
        descricao: "Porção grande, dupla fritura e sal especial.",
        preco: 12.0,
        categoria: "acompanhamentos",
        image: batataFrita,
        tags: ["vegetariano", "finger_food"]
    },
    {
        id: 11,
        nome: "Milkshake de Ovomaltine",
        descricao: "Milkshake cremoso com Ovomaltine e chantilly.",
        preco: 18.0,
        categoria: "bebidas",
        image: milkshake,
        tags: ["sobremesa", "cremoso"]
    },
    {
        id: 12,
        nome: "Wrap de Frango",
        descricao: "Wrap integral recheado com frango, alface e molho de iogurte.",
        preco: 19.5,
        categoria: "pratos",
        image: wrapFrango,
        tags: ["leve", "prático"]
    }
];