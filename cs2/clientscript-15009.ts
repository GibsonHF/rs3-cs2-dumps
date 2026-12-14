//
function script15009(): void {
    if ((IF_FIND(comp(1946, 1)) == 1)) {  // toplevel_v2_combat_bar_mobile_revo_parent:revo_icon
        if (((varbitplayer_21685 != 1) || (varbitplayer_27168 == 1))) {
            CC_SETGRAPHIC(10091 as graphic);
            script14990(0, "Revolution (inactive)<br><br>When active the abilities on this bar will be used automatically in combat.");
        } else if ((script1931() == 1)) {
            CC_SETGRAPHIC(10092 as graphic);
            script14990(0, "Auto Revolution (active)<br><br>Abilities are selected and ordered automatically for your weapon, level and unlocks.");
        } else {
            CC_SETGRAPHIC(10092 as graphic);
            script14990(0, "Revolution (active)<br><br>When active the abilities on this bar will be used automatically in combat.");
        };
    };
    return;
}