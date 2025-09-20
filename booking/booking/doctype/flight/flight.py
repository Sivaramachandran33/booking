# Copyright (c) 2025, siva and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class Flight(Document):
	#  pass
    def before_save(self):
       if self.per_km_amount and self.per_distance:
           self.calculate_fare=self.per_km_amount* self.per_distance
       else:
           self.calculate_fare = 0
           
           
 
