//
function script6210(int0: number): void {
    var string0 = "Join Clan Chat channel";
    IF_SETONCLANCHANNELTRANSMIT(callback(script6210, -2147483645), int0);
    if ((unk10993(0) == 1)) {
        IF_SETGRAPHIC(6255 as graphic, comp(234, 40));  // clan_chat_buttons_dropdown:clan_join_affinedchat_button_gfx
        IF_SETOP(1, "Leave Clan Chat channel", comp(234, 29));  // clan_chat_buttons_dropdown:clan_join_affinedchat_button
        string0 = "Leave Clan Chat channel";
    } else {
        IF_SETGRAPHIC(6256 as graphic, comp(234, 40));  // clan_chat_buttons_dropdown:clan_join_affinedchat_button_gfx
        IF_SETOP(1, "Join Clan Channel", comp(234, 29));  // clan_chat_buttons_dropdown:clan_join_affinedchat_button
    };
    IF_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643), comp(234, 29));  // clan_chat_buttons_dropdown:clan_join_affinedchat_button
    return;
}