//
function script11010(int0: number): void {
    var int1 = script11011(varbitplayer_673, varbitplayer_675, varbitplayer_674);
    switch (int0) {
        case 3: {
            if ((varbitplayer_674 != 1023)) {
                if ((struct_getparam(int1, 2532) != 1)) {
                    IF_SETHIDE(false, comp(1311, 572));  // mtxmgt:appearance_button_adult_icon
                };
            } else {
                IF_SETHIDE(false, comp(1311, 530));  // mtxmgt:modular_pet_buttons_slots
                IF_SETHIDE(false, comp(1311, 572));  // mtxmgt:appearance_button_adult_icon
                IF_SETHIDE(true, comp(1311, 585));  // mtxmgt:pet_abilities_border
                IF_SETHIDE(true, comp(1311, 592));  // mtxmgt:menagerie_click
            };
            break;
        }
        case 4: {
            if ((varbitplayer_674 != 1023)) {
                if ((struct_getparam(int1, 2532) != 1)) {
                    IF_SETHIDE(true, comp(1311, 572));  // mtxmgt:appearance_button_adult_icon
                };
            } else {
                IF_SETHIDE(false, comp(1311, 585));  // mtxmgt:pet_abilities_border
                IF_SETHIDE(false, comp(1311, 592));  // mtxmgt:menagerie_click
                IF_SETHIDE(false, comp(1311, 380));  // mtxmgt:pet_panel
                IF_SETHIDE(true, comp(1311, 530));  // mtxmgt:modular_pet_buttons_slots
                IF_SETHIDE(true, comp(1311, 572));  // mtxmgt:appearance_button_adult_icon
                IF_SETHIDE(true, comp(1311, 418));  // mtxmgt:accept_decline_change
                IF_SETHIDE(true, comp(1311, 402));  // mtxmgt:pet_food_bonus
                IF_SETHIDE(true, comp(1311, 531));  // mtxmgt:modular_pet_armour_build
                IF_SETHIDE(true, comp(1311, 408));  // mtxmgt:pet_benefits
                IF_SETHIDE(false, comp(1311, 419));  // mtxmgt:accept_button
            };
            break;
        }
        case 5: {
            if ((varbitplayer_674 != 1023)) {
            } else {
                IF_SETHIDE(false, comp(1311, 419));  // mtxmgt:accept_button
                IF_SETHIDE(false, comp(1311, 418));  // mtxmgt:accept_decline_change
                IF_SETHIDE(false, comp(1311, 402));  // mtxmgt:pet_food_bonus
                IF_SETHIDE(false, comp(1311, 531));  // mtxmgt:modular_pet_armour_build
                IF_SETHIDE(false, comp(1311, 408));  // mtxmgt:pet_benefits
                IF_SETHIDE(true, comp(1311, 380));  // mtxmgt:pet_panel
            };
            break;
        }
        default: {
            return;
        }
    };
    return;
}