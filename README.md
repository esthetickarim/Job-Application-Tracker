1) Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll

getElementById()

  Selects one element by its ID.
  
  Returns a single element.

getElementsByClassName()

		Selects elements by class name.
		
		Returns a live HTMLCollection (multiple elements).

querySelector()

	Selects the first matching element using CSS selectors.
	
	Returns one element.

querySelectorAll()

		Selects all matching elements using CSS selectors.
		
		Returns a NodeList (not live).

========================================================================================================================================================

How do you create and insert a new element into the DOM?

const div = document.createElement("div");
div.textContent = "Hello World";
document.body.appendChild(div);
Steps:

Create element → createElement()

Add content or attributes

Insert it → appendChild() or append()


=================================================================================================================================================================

What is Event Bubbling?

> Event Bubbling is when an event starts from the target element and then moves upward to its parent elements.

			Example:
			If you click a button inside a div:
			
			First → button runs
			
			Then → div runs
			
			Then → body runs
			
			The event moves bottom to top.

============================================


What is Event Delegation? Why is it useful?

Event Delegation means adding one event listener to a parent element instead of multiple child elements.

		Example:
		Instead of adding click listeners to 10 buttons,
		add one listener to their parent.
		
		It is useful because:
		
		Better performance
		
		Works for dynamically added elements
		
		Cleaner code

=======================================


 Difference between preventDefault() and stopPropagation()

preventDefault()

Stops the default browser action.

Example: Prevent the form from submitting.

stopPropagation()

Stops the event from bubbling to parent elements.

It does NOT stop default behavior.

