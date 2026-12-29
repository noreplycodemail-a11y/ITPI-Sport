export const runPaginatedQuery = async (Model, filter, buildQuery, reqQuery) => {
  const hasPagination =
    reqQuery?.page !== undefined || reqQuery?.limit !== undefined;

  if (!hasPagination) {
    const items = await buildQuery(Model.find(filter));
    return { items, meta: { totalCount: items.length } };
  }

  const page = Math.max(1, parseInt(reqQuery.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(reqQuery.limit, 10) || 10));
  const skip = (page - 1) * limit;

  const [totalCount, items] = await Promise.all([
    Model.countDocuments(filter),
    buildQuery(Model.find(filter)).skip(skip).limit(limit),
  ]);

  return {
    items,
    meta: {
      totalCount,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(totalCount / limit)),
    },
  };
};
