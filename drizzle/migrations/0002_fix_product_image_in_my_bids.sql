CREATE OR REPLACE FUNCTION public.get_my_bids_history(p_limit integer DEFAULT 50, p_offset integer DEFAULT 0)
 RETURNS SETOF jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Não autorizado'; END IF;
  RETURN QUERY
  SELECT jsonb_build_object(
    'id', b.id,
    'auction_id', b.auction_id,
    'price_at_bid', b.price_at_bid,
    'created_at', b.created_at,
    'auction_slug', a.slug,
    'auction_status', a.status,
    'product_name', pr.name,
    'product_image', pr.images[1],
    'is_winner', (a.last_bidder_id = b.user_id AND a.status IN ('pending_audit','finished','confirmed'))
  )
  FROM public.bids b
  LEFT JOIN public.auctions a ON a.id = b.auction_id
  LEFT JOIN public.products pr ON pr.id = a.product_id
  WHERE b.user_id = auth.uid()
  ORDER BY b.created_at DESC
  LIMIT p_limit OFFSET p_offset;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_my_unique_bids()
 RETURNS SETOF jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Não autorizado'; END IF;
  RETURN QUERY
  WITH counts AS (
    SELECT campaign_id, value, count(*) AS c
    FROM public.unique_bids
    GROUP BY campaign_id, value
  )
  SELECT jsonb_build_object(
    'id', ub.id,
    'campaign_id', ub.campaign_id,
    'value', ub.value,
    'created_at', ub.created_at,
    'is_unique', (c.c = 1),
    'campaign_status', cmp.status,
    'campaign_winner_value', cmp.winner_value,
    'campaign_winner_user_id', cmp.winner_user_id,
    'is_winner', (cmp.winner_user_id = ub.user_id AND cmp.winner_value = ub.value),
    'product_name', pr.name,
    'product_image', pr.images[1]
  )
  FROM public.unique_bids ub
  JOIN counts c ON c.campaign_id = ub.campaign_id AND c.value = ub.value
  LEFT JOIN public.unique_bid_campaigns cmp ON cmp.id = ub.campaign_id
  LEFT JOIN public.products pr ON pr.id = cmp.product_id
  WHERE ub.user_id = auth.uid()
  ORDER BY ub.created_at DESC;
END;
$function$;