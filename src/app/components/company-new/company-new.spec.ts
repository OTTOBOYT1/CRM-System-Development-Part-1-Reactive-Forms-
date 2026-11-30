import { describe, expect, it, vi } from 'vitest';
import { CompanyNew } from './company-new';

describe('CompanyNew', () => {
  it('requires a valid company name and email', () => {
    const component = new CompanyNew();
    expect(component.companyForm.invalid).toBe(true);
    component.companyForm.patchValue({ name: 'AB', email: 'info@example.com' });
    expect(component.companyForm.valid).toBe(true);
  });

  it('validates optional codes and phone when filled in', () => {
    const component = new CompanyNew();
    const controls = component.companyForm.controls;
    controls.companyCode.setValue('12A');
    controls.vatCode.setValue('LT123');
    controls.phone.setValue('+37065312345');
    expect(controls.companyCode.invalid).toBe(true);
    expect(controls.vatCode.valid).toBe(true);
    expect(controls.phone.valid).toBe(true);
    controls.phone.setValue('865312345');
    expect(controls.phone.invalid).toBe(true);
    controls.companyCode.setValue('');
    expect(controls.companyCode.valid).toBe(true);
  });

  it('adds and removes contact groups', () => {
    const component = new CompanyNew();
    component.addContact();
    expect(component.contacts.length).toBe(2);
    component.removeContact(0);
    expect(component.contacts.length).toBe(1);
  });

  it('logs only a valid company', () => {
    const component = new CompanyNew();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    try {
      component.register();
      expect(spy).not.toHaveBeenCalled();
      component.companyForm.patchValue({ name: 'AB', email: 'info@example.com' });
      component.register();
      expect(spy).toHaveBeenCalledWith(component.companyForm.getRawValue());
    } finally { spy.mockRestore(); }
  });
});
