//
function script21185(): void {
    if (((varclient_8502 + 750) > CLIENTCLOCK())) {
        return;
    };
    IF_SETONTIMER(callback(), comp(1586, 2));  // plugin_hub_parent_browse:search_listener
    stack(callback());
    stack(103940098);
    unk11443();
    IF_SETHIDE(false, comp(1586, 5));  // plugin_hub_parent_browse:content
    stack(int0);
    stack(int1);
    stack(int2);
    stack("Plugin details can not be loaded at this time. Please try again later.");
    script21189();
    return;
}