//
function script9426(int0: number): void {
    if ((int0 > 0)) {
        IF_SETHIDE(true, comp(711, 494));  // 6awe2_rewards:tier3_hugexp
    };
    varclient_3857 = int0;
    SOUND_VORBIS_VOLUME(36956 as vorbis, 1, 0, 200);
    IF_SETHIDE(true, comp(711, 76));  // 6awe2_rewards:com_76
    IF_SETHIDE(true, comp(711, 216));  // 6awe2_rewards:tier2_armour_torso_graphic
    IF_SETHIDE(true, comp(711, 356));  // 6awe2_rewards:tier1_smallxp_button_over_layer
    IF_SETHIDE(true, comp(711, 107));  // 6awe2_rewards:com_107
    IF_SETHIDE(true, comp(711, 247));  // 6awe2_rewards:tier3_armour_helm_button_on_layer
    IF_SETHIDE(true, comp(711, 387));  // 6awe2_rewards:tier1_largexp_button_text_layer
    IF_SETHIDE(true, comp(711, 138));  // 6awe2_rewards:counter_1_tab_graphic_right
    IF_SETHIDE(true, comp(711, 278));  // 6awe2_rewards:tier1_title_button_active_layer
    IF_SETHIDE(true, comp(711, 418));  // 6awe2_rewards:tier2_mediumxp_price
    IF_SETHIDE(true, comp(711, 197));  // 6awe2_rewards:tier2_ability_button_text_layer
    IF_SETHIDE(true, comp(711, 337));  // 6awe2_rewards:com_337
    switch (int0) {
        case 1: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 76));  // 6awe2_rewards:com_76
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 216));  // 6awe2_rewards:tier2_armour_torso_graphic
            } else if ((varbitplayer_21031 == 3)) {
                IF_SETHIDE(false, comp(711, 356));  // 6awe2_rewards:tier1_smallxp_button_over_layer
            };
            script9423(1);
            break;
        }
        case 2: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 107));  // 6awe2_rewards:com_107
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 247));  // 6awe2_rewards:tier3_armour_helm_button_on_layer
            } else if ((varbitplayer_21031 == 3)) {
                IF_SETHIDE(false, comp(711, 387));  // 6awe2_rewards:tier1_largexp_button_text_layer
            };
            script9423(2);
            break;
        }
        case 3: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 138));  // 6awe2_rewards:counter_1_tab_graphic_right
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 278));  // 6awe2_rewards:tier1_title_button_active_layer
            } else if ((varbitplayer_21031 == 3)) {
                IF_SETHIDE(false, comp(711, 418));  // 6awe2_rewards:tier2_mediumxp_price
            };
            script9423(3);
            break;
        }
        case 4: {
            if ((varbitplayer_21031 == 1)) {
                IF_SETHIDE(false, comp(711, 197));  // 6awe2_rewards:tier2_ability_button_text_layer
            } else if ((varbitplayer_21031 == 2)) {
                IF_SETHIDE(false, comp(711, 337));  // 6awe2_rewards:com_337
            };
            script9423(4);
            break;
        }
    };
    return;
}