import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import FolderPanel from '../FolderPanel.vue'

// Mock folder data
const mockFolder = {
    id: 1,
    name: 'Folder 1',
    parent_id: null,
    children: [
        { id: 2, name: 'Child 1', parent_id: 1 },
        { id: 3, name: 'Child 2', parent_id: 1 },
    ],
}

// Mock store
const selectFolderMock = vi.fn()

vi.mock('@/stores/folderStore', () => ({
    useFolderStore: () => ({ selectFolder: selectFolderMock }),
}))

describe('FolderPanel.vue', () => {
    it('renders selected folder and its children', () => {
        const wrapper = mount(FolderPanel, {
            props: {
                selected: mockFolder,
                children: mockFolder.children,
            },
        })

        expect(wrapper.text()).toContain('Folder 1')
        expect(wrapper.text()).toContain('Child 1')
        expect(wrapper.text()).toContain('Child 2')
    })

    it('shows "No subfolders found" if children empty', () => {
        const wrapper = mount(FolderPanel, {
            props: {
                selected: mockFolder,
                children: [],
            },
        })

        expect(wrapper.text()).toContain('No subfolders found.')
    })

    it('calls store selectFolder on child click', async () => {
        const wrapper = mount(FolderPanel, {
            props: {
                selected: mockFolder,
                children: mockFolder.children,
            },
        })

        const child = wrapper.findComponent({ name: 'div' }) // cari div pertama
        await child.trigger('click')

        // setidaknya selectFolder dipanggil
        expect(selectFolderMock).toHaveBeenCalled()
    })
})
