import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel from './OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel.vue';
import { setOrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient } from '../stores/orquestacion-de-saga-con-corrutinas-en-kotlin-spring-boot.store';
import type { OrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient } from '../api/orquestacion-de-saga-con-corrutinas-en-kotlin-spring-boot-client';

const emptyPage = { items: [], page: 1, size: 20, total: 0 };

describe('OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('executes a command and lists the resulting event', async () => {
    const execute = vi.fn().mockResolvedValue({ type: 'OrderCreated', aggregateId: 'agg-1', version: 1 });
    setOrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient({ execute, list: vi.fn().mockResolvedValue(emptyPage) } as unknown as OrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient);
    const wrapper = mount(OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel);

    await wrapper.get('[data-test="aggregate-id"]').setValue('agg-1');
    await wrapper.get('[data-test="process_orquestacion_de_saga_con_corrutinas_en_kotlin_spring_boot"]').trigger('click');
    await flushPromises();

    expect(wrapper.text()).toContain('OrderCreated v1');
    expect(execute).toHaveBeenCalledWith('agg-1', 'process_orquestacion_de_saga_con_corrutinas_en_kotlin_spring_boot', expect.any(Object), expect.objectContaining({ idempotencyKey: expect.any(String) }));
  });

  it('shows the items the API reads', async () => {
    setOrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient({ list: vi.fn().mockResolvedValue({ items: [{ id: 'agg-9', state: 'PENDING', version: 2 }], page: 1, size: 20, total: 1 }) } as unknown as OrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient);
    const wrapper = mount(OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel);
    await flushPromises();

    expect(wrapper.get('[data-test="item-agg-9"]').text()).toContain('agg-9');
  });

  it('disables commands until an aggregate id is entered', () => {
    setOrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient({ list: vi.fn().mockResolvedValue(emptyPage) } as unknown as OrquestacionDeSagaConCorrutinasEnKotlinSpringBootClient);
    const wrapper = mount(OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel);
    expect(wrapper.get('[data-test="process_orquestacion_de_saga_con_corrutinas_en_kotlin_spring_boot"]').attributes('disabled')).toBeDefined();
  });
});
