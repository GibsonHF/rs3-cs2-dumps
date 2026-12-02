//
function script8174(int0: number, int1: number): void {
    if ((script8874() == 0)) {
        script8306();
        return;
    };
    var int2 = script10405(int0);
    var int3 = struct_getparam(int2, 3503);
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    int4 = IF_GETX(comp(1477, 800));  // toplevel_v2:context_menu_content_layer
    int5 = IF_GETY(comp(1477, 800));  // toplevel_v2:context_menu_content_layer
    [int8, int9] = script8175(int0, IF_GETWIDTH(comp(1477, 800)), IF_GETHEIGHT(comp(1477, 800)));  // toplevel_v2:context_menu_content_layer
    [int6, int7] = script8140(int0, int8, int9);
    script8387(int4, int5, int6, int7, int0);
    stack(int0);
    script21743();
    script8731();
    script8305(int0);
    return;
}