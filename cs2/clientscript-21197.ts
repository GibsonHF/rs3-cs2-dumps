//
function script21197(): void {
    stack(int0);
    stack(1);
    stack(-1);
    unk11899();
    var int2 = [];
    if ((int2 == 1)) {
        IF_TRIGGEROP(comp(1589, 21), -1, 1);  // plugin_hub_parent_install:close_button
        return;
    };
    stack(int0);
    stack(10);
    stack(-1);
    unk11677();
    var string0 = [];
    IF_SETSIZE(0, 72, 1, 0, comp(1589, 7));  // plugin_hub_parent_install:info_layer
    var int3 = 104136711;
    script14391(int3, 0, 0, 0, 0, 0, 0, 72, 1, 0);
    stack(int3);
    stack(0);
    stack(int0);
    stack(1);
    script21190();
    CC_DELETEALL(comp(1589, 18));  // plugin_hub_parent_install:dependency_list
    CC_DELETEALL(comp(1589, 19));  // plugin_hub_parent_install:dependency_scrollbar
    IF_SETTEXT("", comp(1589, 17));  // plugin_hub_parent_install:dependency_title
    IF_SETSCROLLSIZE(0, 0, comp(1589, 18));  // plugin_hub_parent_install:dependency_list
    if ((int1 == 1)) {
        IF_SETTEXT("Install Update", comp(1589, 11));  // plugin_hub_parent_install:install_button
    };
    varclient_8507 = -1;
    stack(21198);
    stack(int0);
    stack(int1);
    IF_SETONTIMER("ii", 104136705);
    stack(int0);
    stack(int1);
    script21199();
    return;
}