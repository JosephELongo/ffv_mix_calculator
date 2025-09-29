var item_indexer =
{ 
     'Potion': '0', 
     'Hi-Potion': '1', 
     'Antidote': '2',
     'Eyedrops': '3',
     'Maiden\'s Kiss': '4',
     'Holy Water': '5',
     'Phoneix Down': '6',
     'Ether': '7',
     'Elixir': '8',
     'Turtle Shell': '9',
     'Dragon Fang': '10',
     'Dark Matter': '11',
};

var recipe_book =
{
    '00': {'Name': 'Potion', 'Effect': '1.8x Potion. Heals 90 HP'},
    '01': {'Name': 'Lifewater', 'Effect': 'Casts Regen'},
    '02': {'Name': 'Neutralizer', 'Effect': 'Cures Poison; Small Heal'},
    '03': {'Name': 'Cure Blindness', 'Effect': 'Cure Blind; Small Heal'},
    '04': {'Name': 'Maiden\'s Kiss', 'Effect': 'Cure Frog; Small Heal'},
    '05': {'Name': 'Potion', 'Effect': '1.8x Potion. Heals 90 HP'},
    '06': {'Name': 'Resurrection', 'Effect': 'Revive With Full HP'},
    '07': {'Name': 'X-Potion', 'Effect': 'Heal Full HP'},
    '08': {'Name': 'Elixir', 'Effect': 'Heal Full HP/MP'},
    '09': {'Name': 'Ether', 'Effect': 'Heals 80 MP'},
    '010': {'Name': 'Dragon Power', 'Effect': 'Battle Level +20'},
    '011': {'Name': 'Devil\'s Juice', 'Effect': 'Deal 666 Damage'},

}

document.addEventListener("DOMContentLoaded", function(){
    item_1 = document.getElementById("item_1");
    item_2 = document.getElementById("item_2");
    mix = document.getElementById("mix");
    mix_result = document.getElementById("mix_result");

    mix.addEventListener("click", function(){
        chosen_item_1 = item_indexer[item_1.value];
        chosen_item_2 = item_indexer[item_2.value];
        recipe_indexer = chosen_item_1 + chosen_item_2
        recipe_result = recipe_book[recipe_indexer]

        if (mix_result.hidden){
            mix_result.hidden = false
        }
        
        mix_result.textContent = `You selected ${item_1.value} and ${item_1.value} \nName: ${recipe_result.Name} \nEffect: ${recipe_result.Effect}`

    })
})