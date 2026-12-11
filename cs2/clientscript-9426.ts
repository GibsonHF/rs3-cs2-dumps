//
function script9426(int0: number): void {
    if ((int0 > 0)) {
        IF_SETHIDE(true, comp(711, 494));  // 6awe2_rewards:instructions
    };
    varclient_3857 = int0;
    SOUND_VORBIS_VOLUME(36956 as vorbis, 1, 0, 200);
    IF_SETHIDE(true, comp(711, 76));  // 6awe2_rewards:tier1_armour_layer
    IF_SETHIDE(true, comp(711, 216));  // 6awe2_rewards:tier2_armour_layer
    IF_SETHIDE(true, comp(711, 356));  // 6awe2_rewards:tier3_armour_layer
    IF_SETHIDE(true, comp(711, 107));  // 6awe2_rewards:tier1_emotes_layer
    IF_SETHIDE(true, comp(711, 247));  // 6awe2_rewards:tier2_emotes_layer
    IF_SETHIDE(true, comp(711, 387));  // 6awe2_rewards:tier3_emotes_layer
    IF_SETHIDE(true, comp(711, 138));  // 6awe2_rewards:tier1_xp_layer
    IF_SETHIDE(true, comp(711, 278));  // 6awe2_rewards:tier2_xp_layer
    IF_SETHIDE(true, comp(711, 418));  // 6awe2_rewards:tier3_xp_layer
    IF_SETHIDE(true, comp(711, 197));  // 6awe2_rewards:tier1_ability_layer
    IF_SETHIDE(true, comp(711, 337));  // 6awe2_rewards:tier2_ability_layer
    switch (int0) {
        case 1: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 76));  // 6awe2_rewards:tier1_armour_layer
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 216));  // 6awe2_rewards:tier2_armour_layer
            } else if ((varbitplayer_21031 == 3)) {
                IF_SETHIDE(false, comp(711, 356));  // 6awe2_rewards:tier3_armour_layer
            };
            script9423(1);
            break;
        }
        case 2: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 107));  // 6awe2_rewards:tier1_emotes_layer
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 247));  // 6awe2_rewards:tier2_emotes_layer
            } else if ((varbitplayer_21031 == 3)) {
                IF_SETHIDE(false, comp(711, 387));  // 6awe2_rewards:tier3_emotes_layer
            };
            script9423(2);
            break;
        }
        case 3: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 138));  // 6awe2_rewards:tier1_xp_layer
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 278));  // 6awe2_rewards:tier2_xp_layer
            } else if ((varbitplayer_21031 == 3)) {
                IF_SETHIDE(false, comp(711, 418));  // 6awe2_rewards:tier3_xp_layer
            };
            script9423(3);
            break;
        }
        case 4: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 197));  // 6awe2_rewards:tier1_ability_layer
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 337));  // 6awe2_rewards:tier2_ability_layer
            };
            script9423(4);
            break;
        }
    };
    return;
}