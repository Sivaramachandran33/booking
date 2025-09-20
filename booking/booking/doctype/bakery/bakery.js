// Copyright (c) 2025, siva and contributors
// For license information, please see license.txt

frappe.ui.form.on('Bakery', {
    per_tea: function(frm) {
        total_amount(frm);
    },
    no_of_tea: function(frm) {
        total_amount(frm);
    }
});

function total_amount(frm) {
    let per_tea = frm.doc.per_tea|| 0;
    let no_of_tea = frm.doc.no_of_tea || 0;
    let total = per_tea * no_of_tea;
    frm.set_value('total_amount', total);
}
