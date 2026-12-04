---
title: Upgrades to Table Widget in Dashboards (Early Adopter)
slug: upgrades-to-table-widget-in-dashboards-early-adopter
id: cmdj2n4sp00016v5phhytotby
summary: We’ve rolled out an early adopter upgrade for table widgets in dashboards to improve the overall consistency and user experience.
categories:
  - DASHBOARDS
  - EARLY ACCESS
published: true
date: '2025-07-25T17:17:56.746Z'
author: lucy.zhao@sentry.io
---

We’ve upgraded table widgets in dashboards to improve the overall consistency and user experience. The changes are currently rolled out to early adopters, with general rollout planned soon after.

### What’s changed?
Table columns can now be temporarily sorted and resized.
![Screenshot 2025-07-25 at 12.07.28 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/5-dX1gs-Screenshot%202025-07-25%20at%2012.07.28%E2%80%AFPM.png)
***Note:** Sorting is limited in Issues and Releases tables due to some columns not supporting sort order.*

We’ve linkified several additional types of columns, including `trace`, `id`, `replayId` and `project.id` cells.
![Screenshot 2025-07-25 at 12.06.40 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/jmF0IYo-Screenshot%202025-07-25%20at%2012.06.40%E2%80%AFPM.png)

We’ve made several small additional UI updates:

- Adding Icons for `browser`, `browser.name`, `os`, and `os.name` cells
    ![Screenshot 2025-07-25 at 11.59.32 AM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/P8P_giU-Screenshot%202025-07-25%20at%2011.59.32%E2%80%AFAM.png)
    
- Adding rich hover popups for `issue` and certain `span.description` cells (dependent on the `span.op` column)
    ![Screenshot 2025-07-25 at 12.00.20 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/1r6Q7uE-Screenshot%202025-07-25%20at%2012.00.20%E2%80%AFPM.png)
    ![Screenshot 2025-07-25 at 12.02.23 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/AnoPo6c-Screenshot%202025-07-25%20at%2012.02.23%E2%80%AFPM.png)

- Improving date formatting for `timestamp` cells
    ![Screenshot 2025-07-25 at 12.03.14 PM.png](https://cslswue7zohm4cat.public.blob.vercel-storage.com/IparUvk-Screenshot%202025-07-25%20at%2012.03.14%E2%80%AFPM.png)    

### Future work planned
This is just the beginning, with the next major change focusing on interactive table cells. The main features planned are:
- Copying a table cell’s text to the clipboard
- Opening external links in a new tab
- Opening a sample row for Spans table in Explore
- Opening an aggregate row and viewing all related samples for Spans table in Explore

Questions? Feedback? Join the conversation in [**Discord**](https://discord.com/channels/621778831602221064/1349050507926175805) or the discussion in [**GitHub**](https://github.com/getsentry/sentry/discussions) .
