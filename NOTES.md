# What I was able to finish

**Requirements**:

- Display key metrics (active products, pending products, companies, users) - ✅
- Show a "Recent products" section with 5 latest registered **active** products ❌
- Include quick action buttons ✅
- Match the design and layout shown in the mockup ✅
- Fetch real data from the API endpoints (real data might differ from values in design mockup) ✅

1. First I implement UI of the home-page content according to the mock
2. I added queries for fetching data from BE 
   3. I used fetch for this - it has simple syntax and automaticaly convert data to JSON
4. I put **metrics** to separated component in order to separate scopes of the components
5. I connect **metrics** to the data from the BE
   6. I ave issue here - I'm showing **active** and **inactive** items only for current page not for all data in the system
   7. Here I would rewrite this - I would use **useQueries** hook with two queries for products
      8. One with **active = true**
      9. Second with **active = false**
      10. Then I would use result from these queries and show data to the user 

# How I would implement second task

- I would find or create modal window
- I would use Hook Form with Zod validation
- After submitting data I would refetch products query to fetch new data from BE

# How I would implement third task

- I would use table from pre-definned components
- I would fetch products data and show them by iterating table rows
- I would implement filter by calling query with param **active** based on user switch state
