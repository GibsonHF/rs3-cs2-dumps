//
function script9423(int0: number): void {
    IF_SETHIDE(true, comp(711, 33));  // 6awe2_rewards:tier1_xp_layer
    IF_SETHIDE(true, comp(711, 44));  // 6awe2_rewards:tier1_armour_gloves
    IF_SETHIDE(true, comp(711, 55));  // 6awe2_rewards:emotes_button
    IF_SETHIDE(true, comp(711, 66));  // 6awe2_rewards:tier2_smallxp
    switch (int0) {
        case 1: {
            IF_SETHIDE(false, comp(711, 33));  // 6awe2_rewards:tier1_xp_layer
            break;
        }
        case 2: {
            IF_SETHIDE(false, comp(711, 44));  // 6awe2_rewards:tier1_armour_gloves
            break;
        }
        case 3: {
            IF_SETHIDE(false, comp(711, 55));  // 6awe2_rewards:emotes_button
            break;
        }
        case 4: {
            IF_SETHIDE(false, comp(711, 66));  // 6awe2_rewards:tier2_smallxp
            break;
        }
    };
    return;
}